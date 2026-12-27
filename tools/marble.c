// Draws a sheet from the steps that marbling.js works out.
//
//   marble <file.ppm> <width cm> <height cm> <pixels across> ... < steps
//
// The edge of every drop starts as a circle and is followed through all the steps after it, with more
// points on it where it gets stretched or bent. Then the drops are filled in the order they fell.
// A pixel is the average of 16 samples, so that the thinnest vein still shows.
#include <math.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

enum { LAND, OPEN, STROKE, PULL, DRIFT, SPRAY };        // the same numbers as in marbling.js
enum { MAX_POINTS = 1 << 22, BLOCK = 1024, SAMPLES = 16 };

typedef struct { int kind, n; float *v; } Step;
typedef struct { int born, ink; float x, y, r, tone, squash, angle; } Drop;
typedef struct { double at; float x, y; } Node;         // `at` runs from 0 to 1 along the edge
typedef struct { int n; Node *node; } Edge;
typedef struct { float left, right, top, bottom; } Box;

static Step *steps;
static int nsteps, dropped;                             // the strokes begin at step `dropped`
static Drop *drops;
static int ndrops;

// the points that are on their way through the steps, and the drop each one belongs to
static double at[MAX_POINTS];
static float px[MAX_POINTS], py[MAX_POINTS];
static int owner[MAX_POINTS];

/* ---------- moving points ---------- */

static void move(const Step *s, float *restrict x, float *restrict y, int n) {
    const float *v = s->v;
    if (s->kind == LAND || s->kind == OPEN) {
        const float a = v[0], b = v[1], r2 = v[2];
        for (int i = 0; i < n; i++) {
            float dx = x[i] - a, dy = y[i] - b, out = sqrtf(1 + r2 / (dx * dx + dy * dy + 1e-9f));
            x[i] = a + dx * out;
            y[i] = b + dy * out;
        }
    } else if (s->kind == STROKE) {
        const float c = v[0], d = v[1], offset = v[2], pull = v[3], reach = v[4], pitch = v[5], sway = v[6], k = v[7];
        const float thin = (pitch > 0 ? 0.02f : 0.04f) / reach;     // half as thick as the needle
        const int teeth = pitch > 0 ? 2 : 0;
        for (int i = 0; i < n; i++) {
            float along = c * x[i] + d * y[i], across = c * y[i] - d * x[i] - offset;
            across -= sway * sinf(k * along + offset);
            float nearest = pitch > 0 ? roundf(across / pitch) * pitch : 0, f = 0;
            for (int j = -teeth; j <= teeth; j++) {
                float q = (across - nearest - j * pitch) / reach;
                q = sqrtf(q * q + thin * thin);
                f += expf(-q) * (1.009f * logf(1 + 1 / q) + 0.608f - 0.181f * q - 0.802f * q * q);
            }
            along += pull * f;
            across += offset + sway * sinf(k * along + offset);
            x[i] = c * along - d * across;
            y[i] = d * along + c * across;
        }
    } else if (s->kind == PULL) {
        const float a = v[0], b = v[1], c = v[2], d = v[3], length = v[4], reach = v[5];
        for (int i = 0; i < n; i++) {
            float dx = x[i] - a, dy = y[i] - b, p = c * dx + d * dy, q = c * dy - d * dx;
            float r = sqrtf(p * p + q * q) + 1e-6f, f = length * expf(-r / reach);
            float along = f * (1 - q * q / (r * reach)), across = f * p * q / (r * reach);
            x[i] += c * along - d * across;
            y[i] += d * along + c * across;
        }
    } else {
        for (int i = 0; i < n; i++) {
            float ux = 0, uy = 0;
            for (const float *w = v; w < v + s->n; w += 4) {
                float f = w[3] * cosf(w[0] * x[i] + w[1] * y[i] + w[2]);
                ux += f * w[1];
                uy -= f * w[0];
            }
            x[i] += ux;
            y[i] += uy;
        }
    }
}

static Box boxOf(const float *x, const float *y, int n) {
    Box b = {1e9f, -1e9f, 1e9f, -1e9f};
    for (int i = 0; i < n; i++) {
        b.left = fminf(b.left, x[i]);
        b.right = fmaxf(b.right, x[i]);
        b.top = fminf(b.top, y[i]);
        b.bottom = fmaxf(b.bottom, y[i]);
    }
    return b;
}

// Is this drop one of the sprinkle, which only falls after the strokes?
static int late(int drop) { return drops[drop].born > dropped; }

// Takes n points through the steps, each from the moment its drop is there. They're in the order the
// drops fell, so the ones that a step can move are always the first few.
static void run(int first, int n, int strokes) {
    float *x = px + first, *y = py + first;
    const int *drop = owner + first;
    const int from = strokes ? late(*drop) ? nsteps : dropped : drops[*drop].born;
    const int to = strokes || late(*drop) ? nsteps : dropped;
    for (int i = from, there = 0; i < to; i++) {
        while (there < n && drops[drop[there]].born <= i) there++;
        if (steps[i].kind == SPRAY) continue;
        if (steps[i].kind != PULL) {
            move(&steps[i], x, y, there);
            continue;
        }
        // a pull only moves what is near it, so leave out the ones that are far from these points
        const Box b = boxOf(x, y, n);
        const float far = 8 * steps[i].v[5];
        for (int near = 0; near < 8 && i < to && steps[i].kind == PULL; i++) {
            const float *v = steps[i].v;
            if (v[0] < b.left - far || v[0] > b.right + far || v[1] < b.top - far || v[1] > b.bottom + far) continue;
            move(&steps[i], x, y, n);
            near++;
        }
        i--;
    }
}

/* ---------- following an edge ---------- */

// Puts a point on its drop as it landed, or on an edge that is already known.
static void place(int i, const Edge *known) {
    if (!known) {
        const Drop *d = drops + owner[i];
        const double t = 2 * M_PI * at[i], r = d->r * (1 + d->squash * cos(2 * (t - d->angle)));
        px[i] = d->x + r * cos(t);
        py[i] = d->y + r * sin(t);
        return;
    }
    const int n = known->n, k = (int)(at[i] * n);
    const float f = at[i] * n - k;
    const Node *a = known->node + (k + n - 1) % n, *b = known->node + k % n, *c = known->node + (k + 1) % n, *d = known->node + (k + 2) % n;
    px[i] = b->x + 0.5f * f * (c->x - a->x + f * (2 * a->x - 5 * b->x + 4 * c->x - d->x + f * (3 * (b->x - c->x) + d->x - a->x)));
    py[i] = b->y + 0.5f * f * (c->y - a->y + f * (2 * a->y - 5 * b->y + 4 * c->y - d->y + f * (3 * (b->y - c->y) + d->y - a->y)));
}

// Is the piece from b to c too long, or bent too much against its neighbours?
static int rough(const Node *a, const Node *b, const Node *c, const Node *d, float fine, Box seen) {
    const float dx = c->x - b->x, dy = c->y - b->y, length = hypotf(dx, dy);
    if (length < fine / 4) return 0;
    if ((b->x < seen.left && c->x < seen.left) || (b->x > seen.right && c->x > seen.right) ||
        (b->y < seen.top && c->y < seen.top) || (b->y > seen.bottom && c->y > seen.bottom)) return 0;
    if (length > 12 * fine) return 1;
    const float ex = b->x - a->x, ey = b->y - a->y, fx = d->x - c->x, fy = d->y - c->y;
    if (ex * dx + ey * dy < 0 || fx * dx + fy * dy < 0) return 1;
    const float bend = fmaxf(fabsf(ex * dy - ey * dx) / (hypotf(ex, ey) * length + 1e-12f),
                             fabsf(fx * dy - fy * dx) / (hypotf(fx, fy) * length + 1e-12f));
    return length * bend > fine / 2;
}

// Follows the edges of the drops from `first` up to `last`: up to the strokes, or through the strokes
// when their edges are `known` up to there.
static void follow(int first, int last, const Edge *known, Edge *edge, float fine, Box seen) {
    int n = 0;
    for (int d = first; d < last; d++) {
        const int count = known ? (known[d].n < 48 ? 48 : known[d].n) : drops[d].r < 0.03f ? 20 : 48;
        edge[d] = (Edge){0, 0};
        for (int i = 0; i < count; i++, n++) {
            owner[n] = d;
            at[n] = (double)i / count;
        }
    }
    for (int round = 0; n && round < 18; round++) {
        for (int i = 0; i < n; i++) place(i, known ? known + owner[i] : 0);
        for (int i = 0, count; i < n; i += count) {
            for (count = 1; count < BLOCK && i + count < n && late(owner[i + count]) == late(owner[i]); count++);
            run(i, count, known != 0);
        }
        // put the new points in their places, then look for pieces that need more
        const int all = n;
        n = 0;
        for (int from = 0, to; from < all; from = to) {
            const int d = owner[from];
            for (to = from; to < all && owner[to] == d; to++);
            Edge *e = edge + d;
            Node *merged = malloc((e->n + to - from) * sizeof *merged);
            int k = 0;
            for (int i = 0, j = from; i < e->n || j < to;) {
                if (j == to || (i < e->n && e->node[i].at < at[j])) merged[k++] = e->node[i++];
                else merged[k++] = (Node){at[j], px[j], py[j]}, j++;
            }
            free(e->node);
            *e = (Edge){k, merged};
        }
        for (int d = first; d < last; d++) {
            const Edge e = edge[d];
            for (int i = 0; i < e.n && n < MAX_POINTS; i++) {
                const Node *b = e.node + i, *c = e.node + (i + 1) % e.n;
                if (!rough(e.node + (i + e.n - 1) % e.n, b, c, e.node + (i + 2) % e.n, fine, seen)) continue;
                owner[n] = d;
                at[n++] = (b->at + (i + 1 == e.n ? 1 : c->at)) / 2;
            }
        }
    }
}

/* ---------- filling ---------- */

typedef struct { int wide, high; float scale, left, top; uint16_t *drop; int *start; } Picture;

// A pixel has 16 rows with one sample each, and every row takes it at another place.
static float sampleAt(int row) { return (row % SAMPLES * 7 % SAMPLES + 0.5f) / SAMPLES; }

static int smaller(const void *a, const void *b) {
    const float p = *(const float *)a, q = *(const float *)b;
    return (p > q) - (p < q);
}

static void fill(Picture *pic, Node *node, int n, uint16_t id) {
    static float *cross;
    static int room;
    int *start = pic->start;
    float high = 1e9f, low = -1e9f;
    for (int i = 0; i < n; i++) {
        node[i].x = (node[i].x - pic->left) * pic->scale;
        node[i].y = (node[i].y - pic->top) * pic->scale * SAMPLES - 0.5f;
        high = fminf(high, node[i].y);
        low = fmaxf(low, node[i].y);
    }
    const int first = (int)fmaxf(ceilf(high), 0), last = (int)fminf(floorf(low), pic->high * SAMPLES - 1);
    if (first > last) return;

    // count the crossings of every row, then write them down in order
    memset(start + first, 0, (last - first + 2) * sizeof *start);
    for (int writing = 0; writing < 2; writing++) {
        for (int i = 0; i < n; i++) {
            const Node *a = node + i, *b = node + (i + 1) % n;
            if (a->y > b->y) {
                const Node *swap = a;
                a = b;
                b = swap;
            }
            const int from = (int)fmaxf(ceilf(a->y), first), to = (int)fminf(ceilf(b->y) - 1, last);
            for (int r = from; r <= to; r++) {
                if (writing) cross[start[r]++] = a->x + (r - a->y) * (b->x - a->x) / (b->y - a->y);
                else start[r + 1]++;
            }
        }
        if (writing) break;
        for (int r = first; r <= last; r++) start[r + 1] += start[r];
        if (start[last + 1] > room) cross = realloc(cross, (room = 2 * start[last + 1]) * sizeof *cross);
    }
    for (int r = first, from = 0; r <= last; from = start[r++]) {
        const int count = start[r] - from;
        float *c = cross + from;
        qsort(c, count, sizeof *c, smaller);
        uint16_t *row = pic->drop + (size_t)r * pic->wide;
        for (int j = 0; j + 1 < count; j += 2) {
            const int a = (int)fmaxf(ceilf(c[j] - sampleAt(r)), 0), b = (int)fminf(floorf(c[j + 1] - sampleAt(r)), pic->wide - 1);
            for (int i = a; i <= b; i++) row[i] = id;
        }
    }
}

/* ---------- ink on paper ---------- */

static float toLight(float c) { return c <= 0.04045f ? c / 12.92f : powf((c + 0.055f) / 1.055f, 2.4f); }
static uint8_t toByte(float c) {
    c = c < 0 ? 0 : c > 1 ? 1 : c;
    return (uint8_t)(255 * (c <= 0.0031308f ? 12.92f * c : 1.055f * powf(c, 1 / 2.4f) - 0.055f) + 0.5f);
}

static float corner(int a, int b, int s) {
    uint32_t h = (uint32_t)(a + s * 7919) * 0x9e3779b1u ^ (uint32_t)(b - s * 104729) * 0x85ebca77u;
    h = (h ^ h >> 15) * 0xc2b2ae3du;
    h = (h ^ h >> 13) * 0x27d4eb2fu;
    return (h ^ h >> 16) * 0x1.0p-32f;
}
static float noise(float x, float y, int s) {           // smooth, from -0.5 to 0.5
    const int a = (int)floorf(x), b = (int)floorf(y);
    float u = x - a, v = y - b;
    u = u * u * (3 - 2 * u);
    v = v * v * (3 - 2 * v);
    return (corner(a, b, s) * (1 - u) + corner(a + 1, b, s) * u) * (1 - v) +
           (corner(a, b + 1, s) * (1 - u) + corner(a + 1, b + 1, s) * u) * v - 0.5f;
}

static void draw(const char *file, float width, float height, int wide, const Edge *before, float (*colour)[3]) {
    Picture pic = {.wide = wide, .high = (int)(wide * height / width + 0.5f), .scale = wide / width, .left = -width / 2, .top = -height / 2};
    pic.drop = calloc((size_t)wide * pic.high * SAMPLES, sizeof *pic.drop);
    pic.start = malloc((pic.high * SAMPLES + 2) * sizeof *pic.start);
    const Box seen = {pic.left - 0.5f, -pic.left + 0.5f, pic.top - 0.5f, -pic.top + 0.5f};
    Edge *edge = malloc(ndrops * sizeof *edge);
    for (int i = 0; i < ndrops; i++) {
        follow(i, i + 1, before, edge, 1.4f / pic.scale, seen);
        fill(&pic, edge[i].node, edge[i].n, i + 1);
        free(edge[i].node);
    }
    free(edge);

    FILE *out = fopen(file, "wb");
    if (!out) {
        perror(file);
        exit(1);
    }
    fprintf(out, "P6\n%d %d\n255\n", wide, pic.high);
    for (int y = 0; y < pic.high; y++) {
        for (int x = 0; x < wide; x++) {
            const float cx = pic.left + (x + 0.5f) / pic.scale, cy = pic.top + (y + 0.5f) / pic.scale;
            float light[3] = {0};
            for (int j = 0; j < SAMPLES; j++) {
                const float *c = colour[pic.drop[(size_t)(y * SAMPLES + j) * wide + x]];
                for (int i = 0; i < 3; i++) light[i] += c[i] / SAMPLES;
            }
            // fibres and grains of pigment, turned a little so that they don't line up with the pixels
            const float u = 0.8f * cx - 0.6f * cy, v = 0.6f * cx + 0.8f * cy;
            const float grain = 0.050f * noise(41 * u, 41 * v, 1) + 0.060f * noise(17 * v, 17 * u, 2) + 0.035f * noise(2.3f * u, 2.3f * v, 3);
            for (int i = 0; i < 3; i++) light[i] = light[i] * (1 + grain) + 0.04f * grain;
            for (int i = 0; i < 3; i++) fputc(toByte(light[i]), out);
        }
    }
    fclose(out);
    free(pic.drop);
    free(pic.start);
}

/* ---------- reading ---------- */

static float number(void) {
    float f;
    if (scanf("%f", &f) != 1) {
        fprintf(stderr, "the steps stop too early\n");
        exit(1);
    }
    return f;
}

int main(int argc, char **argv) {
    // paper and inks, half the tray, then the steps
    const int inks = (int)number();
    float (*ink)[3] = malloc(inks * sizeof *ink);
    for (int i = 0; i < inks; i++) for (int j = 0; j < 3; j++) ink[i][j] = toLight(number() / 255);
    const float w = number(), h = number();
    dropped = (int)number();
    nsteps = (int)number();
    steps = malloc(nsteps * sizeof *steps);
    drops = malloc(nsteps * sizeof *drops);
    for (int i = 0; i < nsteps; i++) {
        Step *s = steps + i;
        s->kind = (int)number();
        s->n = (int)number();
        s->v = malloc(s->n * sizeof *s->v);
        for (int j = 0; j < s->n; j++) s->v[j] = number();
        const float *v = s->v;
        if (s->kind == LAND || s->kind == SPRAY) drops[ndrops++] = (Drop){i + 1, (int)v[3], v[0], v[1], sqrtf(v[2]), v[4], v[5], v[6]};
    }
    if (ndrops >= UINT16_MAX) {
        fprintf(stderr, "%d drops are too many\n", ndrops);
        return 1;
    }

    // a throw that opened wider is a little paler all over
    float (*colour)[3] = malloc((ndrops + 1) * sizeof *colour);
    memcpy(colour[0], ink[0], sizeof *colour);
    for (int i = 0; i < ndrops; i++) {
        const float t = fmaxf(0.90f, fminf(1, 0.95f + 0.012f * drops[i].tone));
        for (int j = 0; j < 3; j++) colour[i + 1][j] = ink[drops[i].ink + 1][j] * t + ink[0][j] * (1 - t);
    }

    Edge *before = malloc(ndrops * sizeof *before);
    follow(0, ndrops, 0, before, 0.025f, (Box){-w, w, -h, h});
    for (char **a = argv + 1; a + 3 < argv + argc; a += 4) draw(a[0], atof(a[1]), atof(a[2]), atoi(a[3]), before, colour);
    return 0;
}
