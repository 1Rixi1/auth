export const OAuthButtons = () => {
    return (
        <div style={{display: 'grid', gap: 8}}>
            <a href="/auth/oauth/yandex">Войти через Яндекс</a>
            <a href="/auth/oauth/vk">Войти через VK</a>
            <a href="/auth/oauth/mail">Войти по mail</a>
        </div>
    );
};

