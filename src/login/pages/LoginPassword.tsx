import { useState } from "react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import { Button, Field, TextField } from "@forkable-co/ui";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

/**
 * The second page of the suite's identity-first sign-in (password only; the
 * username was collected on LoginUsername). Rebuilt from Keycloak's
 * login-password.ftl with the shared kit (@forkable-co/ui). Posts the password to
 * url.loginAction, so it is a drop-in for the "Password Form" authenticator.
 */
export default function LoginPassword(
    props: PageProps<Extract<KcContext, { pageId: "login-password.ftl" }>, I18n>
) {
    const { kcContext, i18n, Template } = props;

    const { realm, url, auth, messagesPerField } = kcContext;

    const { msg, msgStr } = i18n;

    const [isSubmitting, setIsSubmitting] = useState(false);

    const passwordError = messagesPerField.existsError("password")
        ? messagesPerField.getFirstError("password")
        : undefined;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={false}
            displayMessage={passwordError === undefined}
            headerNode={msg("loginAccountTitle")}
        >
            <form
                className="kc-form"
                action={url.loginAction}
                method="post"
                onSubmit={() => {
                    setIsSubmitting(true);
                    return true;
                }}
            >
                {auth?.showUsername && auth.attemptedUsername && (
                    // Identity-first: make it clear WHICH account this password is for
                    // (the email entered on the previous step), with a way back — so it
                    // reads like a deliberate step, not a stray password box.
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: "0.75rem",
                            margin: "0 0 1.25rem",
                            padding: "0.5rem 0.75rem",
                            border: "1px solid var(--line, #d4d4d8)",
                            borderRadius: "8px",
                            background: "var(--surface-2, #f4f4f5)",
                            fontSize: "0.9rem"
                        }}
                    >
                        <span
                            style={{ fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
                            title={auth.attemptedUsername}
                        >
                            {auth.attemptedUsername}
                        </span>
                        {!auth.showResetCredentials && (
                            <a className="kc-link" href={url.loginRestartFlowUrl} style={{ flexShrink: 0 }}>
                                {msgStr("restartLoginTooltip")}
                            </a>
                        )}
                    </div>
                )}

                <Field label={msg("password")} error={passwordError}>
                    {fieldProps => (
                        <TextField
                            {...fieldProps}
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            autoFocus
                            tabIndex={1}
                        />
                    )}
                </Field>

                {realm.resetPasswordAllowed && (
                    <div className="kc-form__row">
                        <span />
                        <a
                            className="kc-link"
                            href={url.loginResetCredentialsUrl}
                            tabIndex={3}
                        >
                            {msg("doForgotPassword")}
                        </a>
                    </div>
                )}

                <div className="kc-form__submit">
                    <Button
                        variant="primary"
                        type="submit"
                        loading={isSubmitting}
                        disabled={isSubmitting}
                        tabIndex={2}
                    >
                        {msgStr("doLogIn")}
                    </Button>
                </div>
            </form>
        </Template>
    );
}
