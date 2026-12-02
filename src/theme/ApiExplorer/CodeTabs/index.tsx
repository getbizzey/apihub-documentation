import React from "react";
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

function LanguageSelect(props: any): React.JSX.Element {
  const { action, languageSet, children } = props;
  const { selectedValue, selectValue, tabValues } = useTabsContextValue(props);
  const panel = React.Children.toArray(children).find(
    (child: any) => child.props.value === selectedValue,
  );

  const handleChange = ({ target }: React.ChangeEvent<HTMLSelectElement>) => {
    const language = languageSet.find((lang: any) => lang.language === target.value);
    selectValue(target.value);
    action.setSelectedVariant((language.variant ?? language.variants[0]).toLowerCase());
    action.setSelectedSample(language.sample);
    action.setLanguage(language);
  };

  return (
    <div className="tabs-container openapi-tabs__code-container">
      <label className={styles.label}>
        Language
        <select className={styles.select} value={selectedValue} onChange={handleChange}>
          {tabValues.map(({ value, label }) => (
            <option key={value} value={value}>
              {languageLabels[value] ?? label ?? value}
            </option>
          ))}
        </select>
      </label>
      {panel && React.cloneElement(panel as React.ReactElement<any>, { className: "margin-top--md" })}
    </div>
  );
}

/**
 * The theme uses CodeTabs both for languages and, nested, for each language's
 * variants/samples. Only the language strip becomes a select.
 */
export default function CodeTabs(props: any): React.JSX.Element {
  const isBrowser = useIsBrowser();

  if (props.includeSample) {
    return <OriginalCodeTabs {...props} />;
  }

  if (props.includeVariant) {
    // Highlight the configured variant (e.g. Java's Unirest), which is the one
    // the snippet is generated for, instead of always the first one.
    const { variant, variants } = props.currentLanguage;
    return <OriginalCodeTabs {...props} defaultValue={(variant ?? variants[0]).toLowerCase()} />;
  }

  // Remount after hydration so the persisted language is applied, like the theme does.
  return (
    <LanguageSelect key={String(isBrowser)} {...props}>
      {sanitizeTabsChildren(props.children)}
    </LanguageSelect>
  );
}
