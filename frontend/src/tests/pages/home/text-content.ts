export function byTextContent(text: string | RegExp) {
    const matches = (value: string | null) => (typeof text === 'string' ? value === text : text.test(value ?? ''));
    return (_: string, element: Element | null) =>
        !!element && matches(element.textContent) && !Array.from(element.children).some((c) => matches(c.textContent));
}
