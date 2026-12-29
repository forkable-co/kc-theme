import { useState } from "react";
import type { PageProps } from "keycloakify/login/pages/PageProps";
import { Button, Checkbox, Field, TextField } from "@forkable-co/ui";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";

/**
 * The suite sign-in page, rebuilt from Keycloak's login.ftl with the shared kit
 * (@forkable-co/ui) instead of PatternFly. Posts the same fields Keycloak's
 * authenticator expects (username/password/rememberMe/credentialId) to
 * url.loginAction, so it is a drop-in for the default login form — only the
 * rendering is ours. Social/identity providers, forgot-password and register
 * links follow the realm's flags.
 */
export default function Login(
    props: PageProps<Extract<KcContext, { pageId: "login.ftl" }>, I18n>
) {
    const { kcContext, i18n, Template } = props;

    const {
        social,
        realm,
        url,
        usernameHidden,
        login,
        auth,
        registrationDisabled,
        messagesPerField
    } = kcContext;

    const { msg, msgStr } = i18n;

    const [isSubmitting, setIsSubmitting] = useState(false);

    const usernameLabelKey = !realm.loginWithEmailAllowed
        ? ("username" as const)
        : realm.registrationEmailAsUsername
          ? ("email" as const)
          : ("usernameOrEmail" as const);

    const usernameError = messagesPerField.existsError("username", "password")
        ? messagesPerField.getFirstError("username", "password")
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
        realm.password &&
        realm.registrationAllowed &&
        !registrationDisabled ? (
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
                        <Field
                            label={msg(usernameLabelKey)}
                            error={usernameError}
                        >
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

                    <Field label={msg("password")} error={usernameError}>
                        {fieldProps => (
                            <TextField
                                {...fieldProps}
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                tabIndex={2}
                            />
                        )}
                    </Field>

                    {(realm.rememberMe || realm.resetPasswordAllowed) && (
                        <div className="kc-form__row">
                            {realm.rememberMe && !usernameHidden ? (
                                <Checkbox
                                    name="rememberMe"
                                    defaultChecked={Boolean(login.rememberMe)}
                                    label={msg("rememberMe")}
                                />
                            ) : (
                                <span />
                            )}
                            {realm.resetPasswordAllowed && (
                                <a
                                    className="kc-link"
                                    href={url.loginResetCredentialsUrl}
                                    tabIndex={5}
                                >
                                    {msg("doForgotPassword")}
                                </a>
                            )}
                        </div>
                    )}

                    <input
                        type="hidden"
                        name="credentialId"
                        value={auth.selectedCredential ?? ""}
                    />

                    <div className="kc-form__submit">
                        <Button
                            variant="primary"
                            type="submit"
                            loading={isSubmitting}
                            disabled={isSubmitting}
                            tabIndex={4}
                        >
                            {msgStr("doLogIn")}
                        </Button>
                    </div>
                </form>
            )}
        </Template>
    );
}
