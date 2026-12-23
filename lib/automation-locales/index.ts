import contentFR from './content-fr.json';
import contentDE from './content-de.json';
import contentEN from './content-en.json';
import contentIT from './content-it.json';
import uiFR from './ui-fr.json';
import uiDE from './ui-de.json';
import uiEN from './ui-en.json';
import uiIT from './ui-it.json';

export const automationContent = { fr: contentFR, de: contentDE, en: contentEN, it: contentIT } satisfies Record<'fr'|'de'|'en'|'it', typeof contentFR>;
export const automationUi = { fr: uiFR, de: uiDE, en: uiEN, it: uiIT } satisfies Record<'fr'|'de'|'en'|'it', typeof uiFR>;
