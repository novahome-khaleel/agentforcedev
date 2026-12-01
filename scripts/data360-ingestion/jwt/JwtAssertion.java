import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.security.Key;
import java.security.KeyStore;
import java.security.PrivateKey;
import java.security.Signature;
import java.time.Instant;
import java.util.Base64;

public class JwtAssertion {
    public static void main(String[] args) throws Exception {
        String keystorePath = requiredEnv("SF_KEYSTORE_PATH");
        String alias = requiredEnv("SF_KEYSTORE_ALIAS");
        char[] storePassword = requiredEnv("SF_KEYSTORE_PASSWORD").toCharArray();
        String keyPasswordValue = System.getenv("SF_KEY_PASSWORD");
        char[] keyPassword = keyPasswordValue == null || keyPasswordValue.isBlank()
            ? storePassword
            : keyPasswordValue.toCharArray();

        KeyStore keystore = loadKeystore(Path.of(keystorePath), storePassword);
        Key key = keystore.getKey(alias, keyPassword);
        if (!(key instanceof PrivateKey)) {
            throw new IllegalArgumentException(
                "The configured alias does not contain a private key."
            );
        }

        PrivateKey privateKey = (PrivateKey) key;
        if (!"RSA".equalsIgnoreCase(privateKey.getAlgorithm())) {
            throw new IllegalArgumentException("The JWT certificate must use an RSA key.");
        }

        String clientId = requiredEnv("SF_CLIENT_ID");
        String username = requiredEnv("SF_USERNAME");
        String audience = requiredEnv("SF_LOGIN_URL").replaceAll("/+$", "");
        long expiresAt = Instant.now().plusSeconds(180).getEpochSecond();

        String header = base64Url("{\"alg\":\"RS256\",\"typ\":\"JWT\"}");
        String claims = base64Url(
            "{\"iss\":\"" + jsonEscape(clientId)
                + "\",\"sub\":\"" + jsonEscape(username)
                + "\",\"aud\":\"" + jsonEscape(audience)
                + "\",\"exp\":" + expiresAt + "}"
        );
        String signingInput = header + "." + claims;

        Signature signer = Signature.getInstance("SHA256withRSA");
        signer.initSign(privateKey);
        signer.update(signingInput.getBytes(StandardCharsets.UTF_8));
        String signature = Base64.getUrlEncoder()
            .withoutPadding()
            .encodeToString(signer.sign());

        System.out.println(signingInput + "." + signature);
    }

    private static KeyStore loadKeystore(Path path, char[] password) throws Exception {
        Exception lastError = null;
        for (String type : new String[] {"JKS", "PKCS12"}) {
            try {
                KeyStore keystore = KeyStore.getInstance(type);
                try (InputStream input = Files.newInputStream(path)) {
                    keystore.load(input, password);
                }
                return keystore;
            } catch (Exception error) {
                lastError = error;
            }
        }

        throw new IllegalArgumentException(
            "Could not open the keystore as JKS or PKCS12; check its path and password.",
            lastError
        );
    }

    private static String requiredEnv(String name) {
        String value = System.getenv(name);
        if (value == null || value.isBlank() || value.startsWith("YOUR_")) {
            throw new IllegalArgumentException("Set " + name + " in your local .env file.");
        }
        return value;
    }

    private static String base64Url(String value) {
        return Base64.getUrlEncoder()
            .withoutPadding()
            .encodeToString(value.getBytes(StandardCharsets.UTF_8));
    }

    private static String jsonEscape(String value) {
        return value.replace("\\", "\\\\").replace("\"", "\\\"");
    }
}
