import {
  Alert,
  Badge,
  Box,
  Button,
  Card,
  Checkbox,
  Clipboard,
  Code,
  Field,
  Flex,
  Group,
  HStack,
  IconButton,
  Input,
  NativeSelect,
  SimpleGrid,
  Stack,
  Switch,
  Tabs,
  Text,
} from "@chakra-ui/react";
import { useState, type ReactNode } from "react";
import type { IconType } from "react-icons";
import { LuCheck, LuExternalLink, LuPlus, LuTrash2 } from "react-icons/lu";
import {
  SiCaddy,
  SiCodeberg,
  SiDiscord,
  SiGithub,
  SiNginxproxymanager,
  SiPatreon,
  SiBluesky,
  SiTraefikproxy,
} from "react-icons/si";

/** A browser-window frame around a toy version of a portal screen. */
export function Frame(props: { url: string; children: ReactNode }) {
  return (
    <Box borderWidth="1px" borderColor="border" rounded="2xl" bg="bg.panel" overflow="hidden">
      <Flex
        align="center"
        gap="3"
        px="4"
        h="10"
        bg="bg.subtle"
        borderBottomWidth="1px"
        borderColor="border"
      >
        <HStack gap="1.5" aria-hidden>
          {[0, 1, 2].map((i) => (
            <Box key={i} boxSize="2.5" rounded="full" bg="border.emphasized" />
          ))}
        </HStack>
        <Text
          flex="1"
          maxW="sm"
          mx="auto"
          px="3"
          py="0.5"
          rounded="md"
          bg="bg.sunken"
          fontFamily="mono"
          textStyle="xs"
          color="fg.muted"
          truncate
          textAlign="center"
        >
          {props.url}
        </Text>
        <Box w="10" aria-hidden />
      </Flex>
      <Box p={{ base: 4, md: 6 }}>{props.children}</Box>
    </Box>
  );
}

function CopyButton({ value, label }: { value: string; label: string }) {
  return (
    <Clipboard.Root value={value}>
      <Clipboard.Trigger asChild>
        <IconButton aria-label={label} size="xs" variant="surface">
          <Clipboard.Indicator />
        </IconButton>
      </Clipboard.Trigger>
    </Clipboard.Root>
  );
}

function CopyField({ label, value }: { label: string; value: string }) {
  return (
    <Field.Root>
      <Field.Label>{label}</Field.Label>
      <Group attached w="full">
        <Input readOnly value={value} fontFamily="mono" textStyle="sm" />
        <Clipboard.Root value={value}>
          <Clipboard.Trigger asChild>
            <IconButton aria-label={`Copy ${label}`} variant="outline">
              <Clipboard.Indicator />
            </IconButton>
          </Clipboard.Trigger>
        </Clipboard.Root>
      </Group>
    </Field.Root>
  );
}

function Toggle(props: { label: string; help: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <Stack gap="1">
      <Switch.Root checked={props.checked} onCheckedChange={(e) => props.onChange(e.checked)}>
        <Switch.HiddenInput />
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Label>{props.label}</Switch.Label>
      </Switch.Root>
      <Text textStyle="xs" color="fg.muted" ps="11">
        {props.help}
      </Text>
    </Stack>
  );
}

function SaveButton(props: { saved: boolean; onSave: () => void; children: ReactNode; size?: "xs" | "md" }) {
  return (
    <Button size={props.size} onClick={props.onSave} disabled={props.saved}>
      {props.saved ? (
        <>
          <LuCheck /> Saved
        </>
      ) : (
        props.children
      )}
    </Button>
  );
}

// ---------- 1. Connections ----------

export function ConnectionToy() {
  const [saved, setSaved] = useState(false);
  const touch = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setSaved(false);
  };

  return (
    <Frame url="portal.foo.com/app/admin/connections">
      <Stack gap="5">
        <HStack gap="2">
          <SiGithub size="20" />
          <Text fontWeight="semibold" color="fg.strong">
            GitHub
          </Text>
        </HStack>
        <CopyField label="Redirect URL" value="https://portal.foo.com/api/auth/callback/github" />
        <Field.Root required>
          <Field.Label>
            Client ID <Field.RequiredIndicator />
          </Field.Label>
          <Input defaultValue="Ov23liQx7Kd2mTf9bR4e" fontFamily="mono" textStyle="sm" onChange={() => setSaved(false)} />
        </Field.Root>
        <Field.Root required>
          <Field.Label>
            Client secret <Field.RequiredIndicator />
          </Field.Label>
          <Input type="password" defaultValue="3f9c0e7a1b5d8c2e4a6f0b9d7c1e3a5f8b2d4c6e" onChange={() => setSaved(false)} />
        </Field.Root>
        <Flex justify="space-between" align="center" gap="3" wrap="wrap">
          <Text textStyle="sm" color="fg.muted" aria-live="polite">
            {saved && "Saved. Restart the app to apply it."}
          </Text>
          <SaveButton saved={saved} onSave={() => setSaved(true)}>
            Save
          </SaveButton>
        </Flex>
      </Stack>
    </Frame>
  );
}

// ---------- 2. Requirement profile ----------

type Requirement = { id: string; label: string; fields: ReactNode };

const GITHUB_PROVERS: Requirement[] = [
  {
    id: "age",
    label: "Account age",
    fields: (
      <Field.Root required>
        <Field.Label textStyle="xs">Minimum account age (days)</Field.Label>
        <Input size="sm" type="number" min={0} defaultValue={365} />
      </Field.Root>
    ),
  },
  {
    id: "activity",
    label: "Recent public activity",
    fields: (
      <Field.Root required>
        <Field.Label textStyle="xs">Active within the last (days)</Field.Label>
        <Input size="sm" type="number" min={0} defaultValue={90} />
      </Field.Root>
    ),
  },
  {
    id: "sponsor",
    label: "GitHub Sponsors backer",
    fields: (
      <>
        <Field.Root>
          <Field.Label textStyle="xs">Backed accounts (comma-separated)</Field.Label>
          <Input size="sm" defaultValue="limentinus-dev" />
        </Field.Root>
        <Field.Root required>
          <Field.Label textStyle="xs">Backing</Field.Label>
          <NativeSelect.Root size="sm">
            <NativeSelect.Field defaultValue="ever">
              <option value="ever">Has ever backed</option>
              <option value="current">Currently backing</option>
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        </Field.Root>
      </>
    ),
  },
];

export function ProfileToy() {
  const [ids, setIds] = useState(["age", "sponsor"]);
  const [saved, setSaved] = useState(false);
  const change = (next: string[]) => {
    setIds(next);
    setSaved(false);
  };
  const available = GITHUB_PROVERS.filter((p) => !ids.includes(p.id));

  return (
    <Frame url="portal.foo.com/app/admin/reputation">
      <Card.Root size="sm" variant="subtle" bg="bg.muted">
        <Card.Header>
          <Card.Title textStyle="md" display="flex" alignItems="center" gap="2">
            <SiGithub /> GitHub
          </Card.Title>
        </Card.Header>
        <Card.Body>
          <Box borderWidth="1px" borderColor="border" rounded="md" p="3" bg="bg.panel" onChange={() => setSaved(false)}>
            <Stack gap="4">
              <HStack gap="3" wrap="wrap" align="end">
                <Field.Root maxW="56">
                  <Field.Label textStyle="xs">Name</Field.Label>
                  <Input size="sm" defaultValue="Sponsors" />
                </Field.Root>
                <Field.Root maxW="28">
                  <Field.Label textStyle="xs">Strong points</Field.Label>
                  <Input size="sm" type="number" min={0} max={100} defaultValue={1} />
                </Field.Root>
                <Field.Root maxW="28">
                  <Field.Label textStyle="xs">Weak points</Field.Label>
                  <Input size="sm" type="number" min={0} max={100} defaultValue={1} />
                </Field.Root>
              </HStack>

              {GITHUB_PROVERS.filter((p) => ids.includes(p.id)).map((p) => (
                <HStack key={p.id} align="start" gap="3" pl="3" borderLeftWidth="2px" borderColor="accent.solid">
                  <Stack gap="2" flex="1">
                    <Text textStyle="sm" fontWeight="medium" color="fg.strong">
                      {p.label}
                    </Text>
                    <SimpleGrid columns={{ base: 1, md: 2 }} gap="3">
                      {p.fields}
                    </SimpleGrid>
                  </Stack>
                  <IconButton
                    aria-label={`Remove ${p.label}`}
                    size="xs"
                    variant="ghost"
                    onClick={() => change(ids.filter((id) => id !== p.id))}
                  >
                    <LuTrash2 />
                  </IconButton>
                </HStack>
              ))}
              {!ids.length && (
                <Text textStyle="xs" color="fg.muted">
                  No requirements: any linked GitHub account counts.
                </Text>
              )}

              {available.length > 0 && (
                <HStack gap="2" wrap="wrap">
                  {available.map((p) => (
                    <Button key={p.id} size="xs" variant="subtle" onClick={() => change([...ids, p.id])}>
                      <LuPlus /> {p.label}
                    </Button>
                  ))}
                </HStack>
              )}

              <HStack>
                <SaveButton size="xs" saved={saved} onSave={() => setSaved(true)}>
                  Save profile
                </SaveButton>
              </HStack>
            </Stack>
          </Box>
        </Card.Body>
      </Card.Root>
      <Text textStyle="xs" color="fg.muted" mt="3">
        An account must pass every requirement in a profile to earn its points.
      </Text>
    </Frame>
  );
}

// ---------- 3. Points threshold ----------

const SAMPLE_ACCOUNTS: { id: string; icon: IconType; name: string; detail: string; weak: number; strong: number }[] = [
  { id: "github", icon: SiGithub, name: "GitHub", detail: "Account is 4 years old", weak: 1, strong: 0 },
  { id: "codeberg", icon: SiCodeberg, name: "Codeberg", detail: "Account is 2 years old", weak: 1, strong: 0 },
  { id: "discord", icon: SiDiscord, name: "Discord", detail: "Member of your server", weak: 1, strong: 0 },
  { id: "patreon", icon: SiPatreon, name: "Patreon", detail: "Has backed your campaign", weak: 1, strong: 1 },
];

function Pips(props: { label: string; have: number; need: number }) {
  const met = props.have >= props.need;
  const count = Math.max(props.have, props.need, 1);
  return (
    <Flex align="center" gap="3" wrap="wrap">
      <Text textStyle="sm" w="28" color="fg.muted">
        {props.label}
      </Text>
      <HStack gap="1.5" aria-hidden>
        {Array.from({ length: count }, (_, i) => (
          <Box
            key={i}
            boxSize="3.5"
            rounded="sm"
            borderWidth="1px"
            borderColor={i < props.need ? (met ? "green.400" : "accent.solid") : "border.emphasized"}
            bg={i < props.have ? (met ? "green.400" : "accent.solid") : "transparent"}
            transition="background 0.2s, border-color 0.2s"
          />
        ))}
      </HStack>
      <Text textStyle="sm" fontFamily="mono" color={met ? "green.300" : "fg"}>
        {props.need === 0 ? `${props.have}, none needed` : `${props.have} of ${props.need}`}
      </Text>
    </Flex>
  );
}

function clampInt(value: string) {
  const n = Number.parseInt(value, 10);
  return Number.isNaN(n) ? 0 : Math.min(Math.max(n, 0), 5);
}

export function ThresholdToy() {
  const [needStrong, setNeedStrong] = useState(1);
  const [needWeak, setNeedWeak] = useState(2);
  const [linked, setLinked] = useState<string[]>(["github"]);

  const accounts = SAMPLE_ACCOUNTS.filter((a) => linked.includes(a.id));
  const weak = accounts.reduce((sum, a) => sum + a.weak, 0);
  const strong = accounts.reduce((sum, a) => sum + a.strong, 0);
  const missing = [
    strong < needStrong && `${needStrong - strong} more strong point${needStrong - strong > 1 ? "s" : ""}`,
    weak < needWeak && `${needWeak - weak} more weak point${needWeak - weak > 1 ? "s" : ""}`,
  ].filter(Boolean);
  // Users always need at least one counting account, even when both thresholds are 0.
  const trusted = missing.length === 0 && accounts.length > 0;

  return (
    <Frame url="portal.foo.com/app/admin/reputation">
      <Stack gap="6">
        <Stack gap="3">
          <Text fontWeight="semibold" color="fg.strong">
            Default access config
          </Text>
          <HStack gap="4" wrap="wrap" align="end">
            <Field.Root maxW="44">
              <Field.Label>Strong points needed</Field.Label>
              <Input
                type="number"
                min={0}
                max={5}
                value={needStrong}
                onChange={(e) => setNeedStrong(clampInt(e.currentTarget.value))}
              />
            </Field.Root>
            <Field.Root maxW="44">
              <Field.Label>And weak points needed</Field.Label>
              <Input
                type="number"
                min={0}
                max={5}
                value={needWeak}
                onChange={(e) => setNeedWeak(clampInt(e.currentTarget.value))}
              />
            </Field.Root>
          </HStack>
        </Stack>

        <Box borderTopWidth="1px" borderColor="border" />

        <Stack gap="3">
          <Text fontWeight="semibold" color="fg.strong">
            Try it: link accounts for a sample user
          </Text>
          <SimpleGrid columns={{ base: 1, sm: 2 }} gap="2">
            {SAMPLE_ACCOUNTS.map((a) => (
              <Checkbox.Root
                key={a.id}
                checked={linked.includes(a.id)}
                onCheckedChange={(e) =>
                  setLinked((ids) => (e.checked ? [...ids, a.id] : ids.filter((id) => id !== a.id)))
                }
                borderWidth="1px"
                borderColor={linked.includes(a.id) ? "accent.emphasized" : "border"}
                bg={linked.includes(a.id) ? "accent.subtle" : "transparent"}
                rounded="lg"
                p="3"
                alignItems="start"
                cursor="pointer"
              >
                <Checkbox.HiddenInput />
                <Checkbox.Control mt="0.5" />
                <Checkbox.Label flex="1">
                  <HStack gap="2">
                    <a.icon /> {a.name}
                  </HStack>
                  <Text textStyle="xs" color="fg.muted" fontWeight="normal">
                    {a.detail}
                  </Text>
                  <Text textStyle="xs" fontFamily="mono" color="accent.fg" fontWeight="normal" mt="1">
                    +{a.weak} weak{a.strong > 0 && `, +${a.strong} strong`}
                  </Text>
                </Checkbox.Label>
              </Checkbox.Root>
            ))}
          </SimpleGrid>
        </Stack>

        <Stack gap="2">
          <Pips label="Strong points" have={strong} need={needStrong} />
          <Pips label="Weak points" have={weak} need={needWeak} />
        </Stack>

        <Box
          aria-live="polite"
          borderWidth="1px"
          rounded="lg"
          px="4"
          py="3"
          borderColor={trusted ? "green.700" : "border"}
          bg={trusted ? "green.950" : "bg.subtle"}
        >
          <Text textStyle="sm" color={trusted ? "green.200" : "fg.muted"}>
            {trusted
              ? "Trusted. This user can now create keys for every service that uses this config."
              : accounts.length === 0
                ? "Not trusted yet: link at least one account that counts."
                : `Not trusted yet: needs ${missing.join(" and ")}.`}
          </Text>
        </Box>
      </Stack>
    </Frame>
  );
}

// ---------- 4. Services ----------

function traefikSnippet(slug: string, hostname: string) {
  return `- "traefik.enable=true"
- "traefik.http.routers.${slug}.rule=Host(\`${hostname}\`)"
- "traefik.http.routers.${slug}.entrypoints=websecure"
- "traefik.http.routers.${slug}.tls.certresolver=letsencrypt"
- "traefik.http.routers.${slug}.middlewares=gateway-auth,gateway-strip-key"
- "traefik.http.services.${slug}.loadbalancer.server.port=8080"`;
}

function caddySnippet(hostname: string) {
  return `${hostname} {
\tforward_auth app:3000 {
\t\turi /api/gateway/verify
\t\tcopy_headers X-User-Id X-Key-Id
\t}

\treverse_proxy my-service:8080 {
\t\theader_up -Authorization
\t\theader_up -X-Api-Key
\t}
}`;
}

const NPM_SNIPPET = `location / {
    auth_request /__gateway_verify;
    auth_request_set $gateway_user $upstream_http_x_user_id;

    include conf.d/include/proxy.conf;
    proxy_set_header Authorization "";
    proxy_set_header X-Api-Key "";
    proxy_set_header X-User-Id $gateway_user;
}

location = /__gateway_verify {
    internal;
    proxy_pass http://app:3000/api/gateway/verify;
    proxy_pass_request_body off;
    proxy_set_header Content-Length "";
    proxy_set_header X-Forwarded-Host $host;
}`;

export function CodeBlock({ code, label }: { code: string; label: string }) {
  return (
    <Box position="relative">
      <Box
        as="pre"
        bg="bg.sunken"
        borderWidth="1px"
        borderColor="border"
        rounded="lg"
        p="4"
        pe="12"
        overflowX="auto"
        fontFamily="mono"
        textStyle="xs"
        lineHeight="1.7"
        color="fg"
        style={{ tabSize: 4 }}
      >
        {code}
      </Box>
      <Box position="absolute" top="2" right="2">
        <CopyButton value={code} label={`Copy ${label}`} />
      </Box>
    </Box>
  );
}

const PROXIES = [
  { value: "traefik", label: "Traefik", icon: SiTraefikproxy },
  { value: "caddy", label: "Caddy", icon: SiCaddy },
  { value: "npm", label: "Nginx Proxy Manager", icon: SiNginxproxymanager },
];

export function ServiceToy() {
  const [name, setName] = useState("Musicbrainz");
  const [hostname, setHostname] = useState("mb.foo.com");
  const [enabled, setEnabled] = useState(true);
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "my-service";
  const host = hostname.trim() || "api.foo.com";

  return (
    <Stack gap="4">
      <Frame url="portal.foo.com/app/admin/services">
        <Stack gap="4">
          <Text fontWeight="semibold" color="fg.strong">
            Add service
          </Text>
          <SimpleGrid columns={{ base: 1, md: 2 }} gap="4">
            <Field.Root required>
              <Field.Label>Name</Field.Label>
              <Input value={name} maxLength={40} onChange={(e) => setName(e.currentTarget.value)} />
            </Field.Root>
            <Field.Root required>
              <Field.Label>Hostname</Field.Label>
              <Input
                value={hostname}
                maxLength={80}
                fontFamily="mono"
                textStyle="sm"
                placeholder="api.foo.com"
                onChange={(e) => setHostname(e.currentTarget.value)}
              />
            </Field.Root>
          </SimpleGrid>
          <Field.Root>
            <Field.Label>Access config</Field.Label>
            <NativeSelect.Root>
              <NativeSelect.Field defaultValue="default">
                <option value="default">Use the default config</option>
                <option value="extend">Extend the default config</option>
                <option value="custom">Custom config only</option>
              </NativeSelect.Field>
              <NativeSelect.Indicator />
            </NativeSelect.Root>
          </Field.Root>
          <Switch.Root checked={enabled} onCheckedChange={(e) => setEnabled(e.checked)}>
            <Switch.HiddenInput />
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Label>Enabled</Switch.Label>
          </Switch.Root>
        </Stack>
      </Frame>

      <Box borderWidth="1px" borderColor="border" rounded="2xl" bg="bg.panel" p={{ base: 4, md: 6 }}>
        <Text fontWeight="semibold" color="fg.strong" mb="1">
          Then point your proxy at it:
        </Text>
        <Text textStyle="sm" color="fg.muted" mb="3">
        </Text>
        <Tabs.Root defaultValue="traefik" variant="line" size="sm">
          <Tabs.List overflowX="auto">
            {PROXIES.map((p) => (
              <Tabs.Trigger key={p.value} value={p.value} whiteSpace="nowrap">
                <p.icon /> {p.label}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          <Tabs.Content value="traefik">
            <CodeBlock label="Traefik labels" code={traefikSnippet(slug, host)} />
          </Tabs.Content>
          <Tabs.Content value="caddy">
            <CodeBlock label="Caddyfile" code={caddySnippet(host)} />
          </Tabs.Content>
          <Tabs.Content value="npm">
            <Text textStyle="xs" color="fg.muted" mb="2">
            </Text>
            <CodeBlock label="Nginx config" code={NPM_SNIPPET} />
          </Tabs.Content>
        </Tabs.Root>
      </Box>
    </Stack>
  );
}

// ---------- 5. User portal ----------

const DEMO_KEY = "lim_7Qm2vX9pTa4KcR8dLw3NfE6hJyB1";

export function UserToy() {
  const [created, setCreated] = useState(false);
  const curl = `curl https://mb.foo.com/api/tags \\
  -H "Authorization: Bearer ${DEMO_KEY}"`;

  return (
    <Stack gap="4">
      <Frame url="portal.foo.com/app/connections">
        <Stack gap="3">
          <Text fontWeight="semibold" color="fg.strong">
            Linked accounts
          </Text>
          {[
            { icon: SiGithub, name: "GitHub", handle: "@ethansh" },
            { icon: SiBluesky, name: "Bluesky", handle: "Jerry C." },
          ].map((a) => (
            <Flex
              key={a.name}
              align="center"
              gap="3"
              borderWidth="1px"
              borderColor="border"
              rounded="lg"
              px="4"
              py="3"
            >
              <a.icon size="18" />
              <Box flex="1">
                <Text fontWeight="medium">{a.name}</Text>
                <Text textStyle="sm" color="fg.muted">
                  {a.handle}
                </Text>
              </Box>
              <Badge colorPalette="green" variant="subtle">
                <LuCheck /> Counts
              </Badge>
            </Flex>
          ))}
          <Text textStyle="sm" color="green.300">
            You have access to Musicbrainz.
          </Text>
        </Stack>
      </Frame>

      <Frame url="portal.foo.com/app/keys">
        {created ? (
          <Stack gap="4">
            <Alert.Root status="success" variant="subtle">
              <Alert.Indicator />
              <Alert.Content gap="2">
                <Alert.Title>Key for Musicbrainz created. Copy it now; you won't see it again.</Alert.Title>
                <Alert.Description>
                  <HStack gap="2" mt="1">
                    <Code px="2" py="1" wordBreak="break-all">
                      {DEMO_KEY}
                    </Code>
                    <CopyButton value={DEMO_KEY} label="Copy key" />
                  </HStack>
                </Alert.Description>
                <HStack>
                  <Button size="xs" variant="outline" onClick={() => setCreated(false)}>
                    I've saved it
                  </Button>
                </HStack>
              </Alert.Content>
            </Alert.Root>
            <Text textStyle="sm" color="fg.muted">
              Send it with each request. Your proxy checks it before Musicbrainz ever sees the request.
            </Text>
            <CodeBlock label="curl example" code={curl} />
          </Stack>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCreated(true);
            }}
          >
            <Stack gap="4">
              <Text fontWeight="semibold" color="fg.strong">
                Create a key
              </Text>
              <SimpleGrid columns={{ base: 1, md: 3 }} gap="4">
                <Field.Root>
                  <Field.Label>Service</Field.Label>
                  <NativeSelect.Root>
                    <NativeSelect.Field defaultValue="musicbrainz">
                      <option value="musicbrainz">Musicbrainz</option>
                    </NativeSelect.Field>
                    <NativeSelect.Indicator />
                  </NativeSelect.Root>
                </Field.Root>
                <Field.Root>
                  <Field.Label>Name</Field.Label>
                  <Input defaultValue="Laptop" maxLength={64} autoComplete="off" />
                </Field.Root>
                <Field.Root>
                  <Field.Label>Expires after</Field.Label>
                  <NativeSelect.Root>
                    <NativeSelect.Field defaultValue="90">
                      <option value="30">30 days</option>
                      <option value="90">90 days</option>
                      <option value="365">1 year</option>
                      <option value="">Never</option>
                    </NativeSelect.Field>
                    <NativeSelect.Indicator />
                  </NativeSelect.Root>
                </Field.Root>
              </SimpleGrid>
              <HStack>
                <Button type="submit">Create key</Button>
              </HStack>
            </Stack>
          </form>
        )}
      </Frame>
    </Stack>
  );
}
