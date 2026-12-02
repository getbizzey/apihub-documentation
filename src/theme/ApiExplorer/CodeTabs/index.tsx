import React from "react";
import clsx from "clsx";
import OriginalCodeTabs from "@theme-original/ApiExplorer/CodeTabs";
import useIsBrowser from "@docusaurus/useIsBrowser";
import { sanitizeTabsChildren, useTabsContextValue } from "@theme/utils/tabsUtils";

import styles from "./styles.module.css";

const languageLabels: Record<string, string> = {
  curl: "cURL",
  nodejs: "Node.js",
  python: "Python",
  java: "Java",
  ruby: "Ruby",
  csharp: "C#",
  php: "PHP",
  go: "Go",
};

function getLabel({ value, label }: any, { includeVariant, currentLanguage }: any): string {
  if (includeVariant) {
    // Tab labels are uppercased by the theme; show the library's own casing.
    return currentLanguage.variants.find((v: string) => v.toLowerCase() === value) ?? label ?? value;
  }
  return languageLabels[value] ?? label ?? value;
}

function SelectTabs(props: any): React.JSX.Element {
  const { action, languageSet, children, className, includeVariant, currentLanguage } = props;
  const { selectedValue, selectValue, tabValues } = useTabsContextValue(props);
  const panel = React.Children.toArray(children).find(
    (child: any) => child.props.value === selectedValue,
  );

  // A single library leaves nothing to choose.
  const showSelect = !includeVariant || tabValues.length > 1;

  const handleChange = ({ target }: React.ChangeEvent<HTMLSelectElement>) => {
    const name = includeVariant ? currentLanguage.language : target.value;
    const language = languageSet.find((lang: any) => lang.language === name);
    selectValue(target.value);
    if (includeVariant) {
      // Like the theme, remember the choice on the shared language object.
      language.variant = target.value;
    }
    action.setSelectedVariant((language.variant ?? language.variants[0]).toLowerCase());
    action.setSelectedSample?.(language.sample);
    action.setLanguage(language);
  };

  return (
    <div className={clsx("tabs-container openapi-tabs__code-container", className)}>
      {showSelect && (
        <label className={styles.label}>
          <span className={styles.labelText}>{includeVariant ? "Library" : "Language"}</span>
          <select className={styles.select} value={selectedValue} onChange={handleChange}>
            {tabValues.map((tab: any) => (
              <option key={tab.value} value={tab.value}>
                {getLabel(tab, props)}
              </option>
            ))}
          </select>
        </label>
      )}
      {panel &&
        React.cloneElement(panel as React.ReactElement<any>, {
          className: showSelect ? "margin-top--md" : undefined,
        })}
    </div>
  );
}

/**
 * The theme uses CodeTabs both for languages and, nested, for each language's
 * variants/samples. Languages and variants (libraries) become selects.
 */
export default function CodeTabs(props: any): React.JSX.Element {
  const isBrowser = useIsBrowser();

  if (props.includeSample) {
    return <OriginalCodeTabs {...props} />;
  }

  let { defaultValue } = props;
  if (props.includeVariant) {
    // Select the configured variant (e.g. Java's Unirest), which is the one
    // the snippet is generated for, instead of always the first one.
    const { variant, variants } = props.currentLanguage;
    defaultValue = (variant ?? variants[0]).toLowerCase();
  }

  // Remount after hydration so the persisted language is applied, like the theme does.
  return (
    <SelectTabs key={String(isBrowser)} {...props} defaultValue={defaultValue}>
      {sanitizeTabsChildren(props.children)}
    </SelectTabs>
  );
}
