export type Language = 'ru' | 'kk' | 'en';
export type Theme = 'light' | 'dark';

export type LocalizedText = Readonly<Record<Language, string>>;

export interface Branch {
  readonly name: LocalizedText;
  readonly address: LocalizedText;
  readonly hours: string;
  readonly phone: string;
  readonly lat: number;
  readonly lng: number;
  readonly link: string;
}

export interface Translation {
  readonly title: string;
  readonly nav: {
    readonly social: string;
    readonly branches: string;
  };
  readonly hero: {
    readonly eyebrow: string;
    readonly titleBefore: string;
    readonly titleAccent: string;
    readonly titleAfter: string;
    readonly lead: string;
    readonly stats: readonly { readonly value: string; readonly label: string }[];
    readonly price: string;
  };
  readonly cta: {
    readonly glovo: string;
    readonly yandex: string;
    readonly wolt: string;
    readonly review: string;
  };
  readonly social: {
    readonly eyebrow: string;
    readonly title: string;
  };
  readonly branches: {
    readonly eyebrow: string;
    readonly title: string;
    readonly openIn2gis: string;
    readonly mapUnavailable: string;
  };
  readonly modal: {
    readonly close: string;
    readonly title: string;
    readonly text: string;
  };
  readonly footer: string;
}
