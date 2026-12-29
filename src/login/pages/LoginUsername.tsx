import { useState } from "react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import { Button, Checkbox, Field, TextField } from "@forkable-co/ui";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

/**
 * The first page of the suite's identity-first sign-in (username/email only; the
 * password is collected on the next step, LoginPassword). Rebuilt from Keycloak's
 * login-username.ftl with the shared kit (@forkable-co/ui). Posts the fields
 * Keycloak's "Username Form" authenticator expects (username/rememberMe) to
 * url.loginAction, so it is a drop-in — only the rendering is ours.
 */
export default function LoginUsername(
    props: PageProps<Extract<KcContext, { pageId: "login-username.ftl" }>, I18n>
) {
    const { kcContext, i18n, Template } = props;

    const { social, realm, url, usernameHidden, login, registrationDisabled, messagesPerField } =
        kcContext;

    const { msg, msgStr } = i18n;

    const [isSubmitting, setIsSubmitting] = useState(false);

    const usernameLabelKey = !realm.loginWithEmailAllowed
        ? ("username" as const)
        : realm.registrationEmailAsUsername
          ? ("email" as const)
          : ("usernameOrEmail" as const);

    const usernameError = messagesPerField.existsError("username")
        ? messagesPerField.getFirstError("username")
        : undefined;

    const providers = social?.providers ?? [];

    const socialProvidersNode =
        providers.length > 0 ? (
            <div className="kc-social">
                <div className="kc-social__divider">
                    {msg("identity-provider-login-label")}
                </div>
                {providers.map(provider => (
                    <Button
                        key={provider.alias}
                        variant="ghost"
                        onClick={() => {
                            window.location.href = provider.loginUrl;
                        }}
                    >
                        {provider.displayName}
                    </Button>
                ))}
            </div>
        ) : null;

    const infoNode =
        realm.password && realm.registrationAllowed && !registrationDisabled ? (
            <span>
                {msg("noAccount")}{" "}
                <a className="kc-link" href={url.registrationUrl}>
                    {msg("doRegister")}
                </a>
            </span>
        ) : null;

    return (
        <Template
            kcContext={kcContext}
            i18n={i18n}
            doUseDefaultCss={false}
            displayInfo={infoNode != null}
            displayMessage={usernameError === undefined}
            headerNode={msg("loginAccountTitle")}
            socialProvidersNode={socialProvidersNode}
            infoNode={infoNode}
        >
            {realm.password && (
                <form
                    className="kc-form"
                    action={url.loginAction}
                    method="post"
                    onSubmit={() => {
                        setIsSubmitting(true);
                        return true;
                    }}
                >
                    {!usernameHidden && (
                        <Field label={msg(usernameLabelKey)} error={usernameError}>
                            {fieldProps => (
                                <TextField
                                    {...fieldProps}
                                    name="username"
                                    type="text"
                                    defaultValue={login.username ?? ""}
                                    autoFocus
                                    autoComplete="username"
                                    tabIndex={1}
                                />
                            )}
                        </Field>
                    )}

                    {realm.rememberMe && !usernameHidden && (
                        <div className="kc-form__row">
                            <Checkbox
                                name="rememberMe"
                                defaultChecked={Boolean(login.rememberMe)}
                                label={msg("rememberMe")}
                            />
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
            )}
        </Template>
    );
}
