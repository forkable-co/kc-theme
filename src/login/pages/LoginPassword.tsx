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

    const { realm, url, messagesPerField } = kcContext;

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
