// Small helpers that build the page.

// "al-Khattabi" isn't broken after its hyphen
const whole = text => text.split(/((?<![\p{L}'])(?:w?a[a-z]{1,2})-[^\s,.;:)]+)/iu).map((part, i) => (i % 2 ? el('span', { class: 'whole' }, part) : part));

export function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
        if (typeof value === 'function') node.addEventListener(key, value);
        else if (value !== false && value != null) node.setAttribute(key, value === true ? '' : value);
    }
    const inside = children.flat(Infinity).filter(child => child != null && child !== false && child !== '');
    node.append(...(['p', 'a', 'h1'].includes(tag) ? inside.flatMap(child => (typeof child === 'string' ? whole(child) : child)) : inside));
    return node;
}

export const link = (href, ...children) => el('a', { href }, ...children);

// {0} becomes the first value, which can be a node, and {link:list} the link called `list`
export function fill(text, ...values) {
    return text.split(/(\{[^}]+\})/).map(part => {
        const [, key] = part.match(/^\{(.+)\}$/) ?? [];
        if (!key) return part;
        return key.startsWith('link:') ? values.at(-1)[key.slice(5)] : values[key];
    });
}
export const plain = (text, ...values) => fill(text, ...values).join('');
