import { objectTypes } from "./objects";
import { sectionTypes } from "./sections";
import { documentTypes, singletonNames } from "./documents";
import { contentSection, pageAddition } from "./pageAddition";

export const schemaTypes = [...objectTypes, ...sectionTypes, ...documentTypes, contentSection, pageAddition];
export const singletonTypes = new Set(singletonNames);
