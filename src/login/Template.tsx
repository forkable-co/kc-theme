import { useEffect } from "react";
import type { TemplateProps } from "keycloakify/login/TemplateProps";
import { Card, CyclingGreeting } from "@forkable-co/ui";
import type { KcContext } from "./KcContext";
import type { I18n } from "./i18n";
import "./theme.css";

/**
 * The page shell for every forkable login page: a centred card on the suite's
 * neutral background, with the suite wordmark + a cycling time-of-day greeting
 * above it, the Keycloak message banner, then the page's own content, social
 * providers and info footer. Styled entirely by the suite kit + tokens — the
 * default Keycloak CSS is never loaded for these pages.
 */
export default function Template(props: TemplateProps<KcContext, I18n>) {
    const {
        displayInfo = false,
        displayMessage = true,
        headerNode,
        socialProvidersNode = null,
        infoNode = null,
        documentTitle,
        kcContext,
        i18n,
        children
    } = props;

    const { msgStr, currentLanguage, enabledLanguages } = i18n;
    const { realm, message } = kcContext;

    useEffect(() => {
        document.title = documentTitle ?? msgStr("loginTitle", realm.displayName);
    }, [documentTitle, msgStr, realm.displayName]);

    return (
        <div className="kc-page">
            <div className="kc-shell">
                <header className="kc-brand">
                    <div className="kc-brand__wordmark">
                        {realm.displayName || "forkable"}
                    </div>
                    <CyclingGreeting className="kc-brand__greeting" />
                </header>

                <Card elevated>
                    {headerNode != null && (
                        <h1 className="kc-card__title">{headerNode}</h1>
                    )}

                    {displayMessage &&
                        message != null &&
                        message.summary !== "" && (
                            <div
                                className={`kc-alert kc-alert--${message.type}`}
                                role={
                                    message.type === "error" ||
                                    message.type === "warning"
                                        ? "alert"
                                        : "status"
                                }
                                // Keycloak pre-escapes summary to safe HTML
                                // (links in some messages); render as markup.
                                dangerouslySetInnerHTML={{
                                    __html: message.summary
                                }}
                            />
                        )}

                    {children}

                    {socialProvidersNode}

                    {displayInfo && infoNode != null && (
                        <div className="kc-footer">{infoNode}</div>
                    )}
                </Card>

                {enabledLanguages.length > 1 && (
                    <div className="kc-locale">
                        <select
                            aria-label={msgStr("languages")}
                            value={currentLanguage.languageTag}
                            onChange={event => {
                                const next = enabledLanguages.find(
                                    lang => lang.languageTag === event.target.value
                                );
                                if (next !== undefined) {
                                    window.location.href = next.href;
                                }
                            }}
                        >
                            {enabledLanguages.map(({ languageTag, label }) => (
                                <option key={languageTag} value={languageTag}>
                                    {label}
                                </option>
                            ))}
                        </select>
                    </div>
                )}
            </div>
        </div>
    );
}
