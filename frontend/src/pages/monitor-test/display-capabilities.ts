export interface DisplayCapabilities {
    hdr: boolean;
    wideGamut: boolean;
}

export function detectDisplayCapabilities(matchMedia: (query: string) => MediaQueryList): DisplayCapabilities {
    return {
        hdr: matchMedia('(dynamic-range: high)').matches,
        wideGamut: matchMedia('(color-gamut: p3)').matches,
    };
}
