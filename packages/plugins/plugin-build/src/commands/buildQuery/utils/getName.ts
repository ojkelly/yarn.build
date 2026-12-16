import { Ident } from "@yarnpkg/core";
import { Maybe } from "@ojkelly/yarn-build-shared/src/types/index.js";

export const getName = (value: Maybe<Ident>): string => {
  if (value == null) {
    throw new Error("Invalid name");
  }
  if (value.scope) {
    return `@${value.scope}/${value.name}`;
  }

  return value.name;
};
