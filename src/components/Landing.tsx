import {
  Accordion,
  Badge,
  Box,
  Button,
  ChakraProvider,
  Collapsible,
  Container,
  Flex,
  Grid,
  Heading,
  HStack,
  Link,
  Stack,
  Tabs,
  List,
  Span,
  Text,
} from "@chakra-ui/react";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import {
  LuBookOpen,
  LuCheck,
  LuChevronDown,
  LuEyeOff,
  LuGauge,
  LuMapPin,
  LuPuzzle,
  LuRefreshCw,
  LuScrollText,
  LuServer,
  LuTicket,
  LuUserCheck,
  LuX,
  LuUsers,
} from "react-icons/lu";
import {
  SiBluesky,
  SiCaddy,
  SiCodeberg,
  SiDiscord,
  SiForgejo,
  SiGitea,
  SiGithub,
  SiGitlab,
  SiGoogle,
  SiNginxproxymanager,
  SiOpencollective,
  SiOpenid,
  SiPatreon,
  SiTraefikproxy,
} from "react-icons/si";

import { system } from "../theme";
import { GatewayFlow } from "./GatewayFlow";
import { ConnectionToy, ProfileToy, ServiceToy, ThresholdToy, UserToy } from "./Toys";

// Placeholders until the real sites exist.
const DOCS_URL = "https://docs.foo.com/limentinus";
const GITHUB_URL = "https://github.com/example/limentinus";

function Logo() {
  // A doorway: two posts under a lintel.
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden fill="none">
      <rect x="2" y="3" width="20" height="4" rx="1" fill="#6680ff" />
      <rect x="5" y="7" width="3" height="14" fill="#b6c4fb" />
      <rect x="16" y="7" width="3" height="14" fill="#b6c4fb" />
    </svg>
  );
}

function Header() {
  return (
    <Box
      as="header"
      position="sticky"
      top="0"
      zIndex="sticky"
      bg="rgba(23, 24, 28, 0.85)"
      backdropFilter="blur(12px)"
      borderBottomWidth="1px"
      borderColor="border"
    >
      <Container maxW="7xl">
        <Flex h="16" align="center" justify="space-between">
          <HStack gap="2.5">
            <Logo />
            <Text fontWeight="semibold" textStyle="lg" color="fg.strong" letterSpacing="tight">
              Limentinus
            </Text>
          </HStack>
          <HStack gap="1" as="nav" aria-label="External">
            <Button asChild variant="ghost" size="sm" color="fg">
              <a href={DOCS_URL}>
                <LuBookOpen /> Docs
              </a>
            </Button>
            <Button asChild variant="ghost" size="sm" color="fg">
              <a href={GITHUB_URL}>
                <SiGithub /> GitHub
              </a>
            </Button>
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
}

function Hero() {
  return (
    <Container maxW="7xl" pt={{ base: 14, md: 24 }} pb={{ base: 16, md: 28 }}>
      <Grid templateColumns={{ base: "1fr", lg: "5fr 6fr" }} gap={{ base: 12, lg: 16 }} alignItems="center">
        <Stack gap="6" align="start">
          <Heading
            as="h1"
            fontSize={{ base: "4xl", md: "5xl" }}
            lineHeight="1.08"
            fontWeight="bold"
            letterSpacing="-0.025em"
            bgImage="linear-gradient(135deg, #ffffff 30%, #b6c4fb)"
            bgClip="text"
            color="transparent"
            maxW="18ch"
          >
            Open your self-hosted APIs to real people.
          </Heading>
          <Text textStyle="lg" color="fg.muted" maxW="52ch" lineHeight="1.7">
            <Stack>
            <Box>Limentinus is a self-hosted, <i>self-service</i> access portal and API gateway that works with your homelab.</Box>
            <Box>Anyone can sign up but API keys are are earned with reputation users <i>already have elsewhere.</i></Box>
            <Box>
              Use Limentinus to gate your APIs with automated user trust and leverage your existing reverse proxy to route traffic.
            </Box>
            </Stack>
          </Text>
          <HStack gap="3" wrap="wrap">
            <Button asChild size="lg" rounded="xl">
              <a href={DOCS_URL}>Read the docs</a>
            </Button>
            <Button asChild size="lg" rounded="xl" variant="outline">
              <a href={GITHUB_URL}>
                <SiGithub /> View on GitHub
              </a>
            </Button>
          </HStack>
          <HStack gap="4" wrap="wrap" color="fg.muted" textStyle="sm" pt="2">
            <Text>Works with</Text>
            {[
              { icon: SiTraefikproxy, label: "Traefik" },
              { icon: SiCaddy, label: "Caddy" },
              { icon: SiNginxproxymanager, label: "Nginx Proxy Manager" },
            ].map((p) => (
              <HStack key={p.label} gap="1.5" color="fg">
                <p.icon /> {p.label}
              </HStack>
            ))}
          </HStack>
        </Stack>
        <GatewayFlow />
      </Grid>
    </Container>
  );
}

const PROVIDERS = [
  { icon: SiGithub, label: "GitHub" },
  { icon: SiGitlab, label: "GitLab" },
  { icon: SiDiscord, label: "Discord" },
  { icon: SiPatreon, label: "Patreon" },
  { icon: SiOpencollective, label: "Open Collective" },
  { icon: SiBluesky, label: "Bluesky" },
  { icon: SiCodeberg, label: "Codeberg" },
  { icon: SiForgejo, label: "Forgejo" },
  { icon: SiGitea, label: "Gitea" },
  { icon: SiGoogle, label: "Google" },
  { icon: SiOpenid, label: "Any OpenID Connect server" },
];

const GATEWAY_ANSWERS = [
  { code: "200", text: "Passed on, with the key removed" },
  { code: "401", text: "Missing or unknown key, or a banned owner" },
  { code: "403", text: "The owner has no access to this service" },
];

function B({ children }: { children: ReactNode }) {
  return (
    <Box as="strong" color="fg.strong" fontWeight="semibold">
      {children}
    </Box>
  );
}

const STEPS: { title: ReactNode; body: ReactNode; extra?: ReactNode; toy: ReactNode }[] = [
  {
    title: (
      <>
        Create <B>Connections</B> for each identity provider you want users to build reputation
        with.
      </>
    ),
    body: "Pick and choose from a list of well-known providers or bring-your-own OIDC provider.",
    extra: (
      <Flex gap="2" wrap="wrap">
        {PROVIDERS.map((p) => (
          <Badge key={p.label} variant="outline" size="lg" color="fg" fontWeight="normal">
            <p.icon /> {p.label}
          </Badge>
        ))}
      </Flex>
    ),
    toy: <ConnectionToy />,
  },
  {
    title: (
      <>
        Define <B>Reputation</B> requirements for each Connection. Accounts that meet them earn{" "}
        <B>points</B> toward being trusted.
      </>
    ),
    body: (<Stack>
      <Box>A requirement profile is a set of checks a linked account must pass, like account age or recent activity.</Box>
      <Box>Give easy-to-fake requirements <strong>weak</strong> points and hard-to-fake ones <strong>strong</strong> points.</Box>
    </Stack>),
    toy: <ProfileToy />,
  },
  {
    title: (
      <>
        Set the <B>reputation points</B> a user needs before you trust them.
      </>
    ),
    body: (<Stack>
      <Box>Set a combination of weak and strong signals (points) to gate the threshold for trust.</Box>
      <Box>Strong points can be used as a "hard requirement" to prevent weak signals from gaining trust too easily.</Box>
      </Stack>),
    toy: <ThresholdToy />,
  },
  {
    title: (
      <>
        Create <B>Services</B>, each on its own hostname, gated by reputation points.
      </>
    ),
    body: (<Stack>
      <Box>
        Limentinus works with your reverse proxy like a thin API gateway.
      </Box>
      <Box>
        For every request to a service, the proxy asks Limentinus about the API key first, then acts on the answer.
      </Box>
      <Box>
        Services can use the default access config, extend it, or set their own.
      </Box>
      </Stack>),
    extra: (
      <Stack as="dl" gap="2" textStyle="sm">
        {GATEWAY_ANSWERS.map((a) => (
          <HStack key={a.code} gap="3" align="baseline">
            <Text
              as="dt"
              fontFamily="mono"
              fontWeight="medium"
              color={a.code === "200" ? "green.300" : "fg.strong"}
              minW="9"
            >
              {a.code}
            </Text>
            <Text as="dd" color="fg.muted">
              {a.text}
            </Text>
          </HStack>
        ))}
      </Stack>
    ),
    toy: <ServiceToy />,
  },
  {
    title: (
      <>
        Your users sign up, link their accounts, and become trusted on their own.
      </>
    ),
    body: (<Stack>
      <Box>
        There's no approval queue for you to work through since every user builds their own reputation.
      </Box>
      <Box>
        A user can automatically create API Keys for any Service their reputation points gate them through.
      </Box>
      </Stack>),
    toy: <UserToy />,
  },
];

function HowItWorks() {
  return (
    <Box as="section" aria-labelledby="how" borderTopWidth="1px" borderColor="border" bg="bg.subtle">
      <Container maxW="7xl" py={{ base: 16, md: 24 }}>
        <Stack gap="3" mb={{ base: 12, md: 16 }} maxW="2xl">
          <Heading id="how" as="h2" fontSize={{ base: "3xl", md: "4xl" }} letterSpacing="-0.02em" color="fg.strong">
            How does it work?
          </Heading>
          <Text textStyle="lg" color="fg.muted">
            From a fresh install to users holding keys, in five steps.
          </Text>
        </Stack>

        <Stack as="ol" gap={{ base: 16, md: 24 }} listStyleType="none">
          {STEPS.map((step, i) => (
            <Grid
              as="li"
              key={i}
              templateColumns={{ base: "1fr", lg: "5fr 7fr" }}
              gap={{ base: 8, lg: 14 }}
              alignItems="start"
            >
              <Stack gap="5" position={{ lg: "sticky" }} top={{ lg: "24" }}>
                <Flex
                  boxSize="9"
                  rounded="full"
                  bg="accent.200"
                  color="accent.contrast"
                  align="center"
                  justify="center"
                  fontWeight="bold"
                  fontFamily="mono"
                  aria-hidden
                >
                  {i + 1}
                </Flex>
                <Heading as="h3" fontSize={{ base: "xl", md: "2xl" }} lineHeight="1.35" fontWeight="normal" color="fg">
                  {step.title}
                </Heading>
                <Text color="fg.muted" lineHeight="1.7" maxW="60ch">
                  {step.body}
                </Text>
                {step.extra}
              </Stack>
              <Box minW="0">{step.toy}</Box>
            </Grid>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}

const FEATURE_GROUPS: { title: string; items: { icon: IconType; title: string; text: ReactNode }[] }[] = [
  {
    title: "Trust on your terms",
    items: [
      {
        icon: LuTicket,
        title: "Invite codes",
        text: "Hand out timed/usage expiring codes that give access to chosen services.",
      },
      {
        icon: LuUserCheck,
        title: "Direct grants",
        text: "Let a friend in without any linked accounts. Grant access to one service or several from the admin UI.",
      },
      {
        icon: LuRefreshCw,
        title: "Access that keeps up",
        text: "Unlinked accounts, lapsed requirements and bans remove access. Config changes wait until you choose to re-evaluate.",
      },
    ],
  },
  {
    title: "Abuse protection",
    items: [
      {
        icon: LuPuzzle,
        title: "Sign-up checks",
        text: <>Use <Link href="https://trycap.dev/" target="_blank">Cap.js</Link> or <Link href="https://www.cloudflare.com/products/turnstile/">Cloudflare Turnstile</Link> to slow down bulk sign-ups.</>,
      },
      {
        icon: LuMapPin,
        title: "Sign-in locations",
        text: "Flag impossible travel, email users about logins from a new country, and limit which countries can sign up.",
      },
      {
        icon: LuGauge,
        title: "Granular rate limits",
        text: "Budget requests per-user globally or per service. Clients over budget get 429 with a Retry-After header.",
      },
    ],
  },
  {
    title: "Easy to run",
    items: [
      {
        icon: LuServer,
        title: "Simple Deployment",
        text: "Deploy with a single Docker Compose stack",
      },
      {
        icon: LuUsers,
        title: "Psuedo Multi Tenant",
        text: "Group your Users into Cohorts that are limited to specific sets of Services, manually or via invite code.",
      },
      {
        icon: LuScrollText,
        title: "Event log",
        text: "Every trust decision is recorded on the user, so you can see how someone got access and why they lost it.",
      }
    ],
  },
];

function Features() {
  return (
    <Box as="section" aria-labelledby="features" borderTopWidth="1px" borderColor="border">
      <Container maxW="7xl" py={{ base: 16, md: 24 }}>
        <Stack gap="3" mb={{ base: 10, md: 14 }} maxW="2xl">
          <Heading id="features" as="h2" fontSize={{ base: "3xl", md: "4xl" }} letterSpacing="-0.02em" color="fg.strong">
            Also built in
          </Heading>
          <Text textStyle="lg" color="fg.muted">
            Batteries-included features so you spend less time managing Limentinus and more time building what you love.
          </Text>
        </Stack>
        <Grid templateColumns={{ base: "1fr", md: "repeat(3, 1fr)" }} gap={{ base: 12, md: 10 }}>
          {FEATURE_GROUPS.map((group) => (
            <Stack key={group.title} gap="0">
              <Heading as="h3" textStyle="md" fontWeight="semibold" color="accent.fg" pb="3">
                {group.title}
              </Heading>
              {group.items.map((item) => (
                <Stack key={item.title} gap="2" py="5" borderTopWidth="1px" borderColor="border">
                  <HStack gap="2.5" color="fg.strong">
                    <Box as={item.icon} color="accent.solid" flexShrink="0" />
                    <Heading as="h4" textStyle="md" fontWeight="semibold">
                      {item.title}
                    </Heading>
                  </HStack>
                  <Text textStyle="sm" color="fg.muted" lineHeight="1.7">
                    {item.text}
                  </Text>
                </Stack>
              ))}
            </Stack>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

const FIT = [
  {
    good: true,
    title: "Use Limentinus if",
    items: [
      "You're a solo developer or a very small team.",
      "Your user base is small, from about a hundred to a few thousand people.",
      "You already run a self-hosted stack, or you're starting from scratch.",
      "A few minutes of downtime during an update is acceptable.",
    ],
  },
  {
    good: false,
    title: "Don't use Limentinus if",
    items: [
      "You have a very large user base or a high volume of requests.",
      "Your services need high availability.",
      "You need a full-featured API gateway, such as Kong or APISIX.",
    ],
  },
];

function WhyUse() {
  return (
    <Box as="section" aria-labelledby="why" borderTopWidth="1px" borderColor="border" bg="bg.subtle">
      <Container maxW="7xl" py={{ base: 16, md: 24 }}>
        <Stack gap="5" mb={{ base: 10, md: 14 }} maxW="3xl">
          <Heading id="why" as="h2" fontSize={{ base: "3xl", md: "4xl" }} letterSpacing="-0.02em" color="fg.strong">
            Why use Limentinus?
          </Heading>
          <Text textStyle={{ base: "lg", md: "xl" }} color="fg" lineHeight="1.6">
            Limentinus fills the gap for public-facing, self-hosted API services that need{" "}
            <i>open</i> registration and authentication. It leans on self-hosted tools you may already run, like your reverse
            proxy, Cap and CrowdSec, instead of reinventing them.
          </Text>
          <Text textStyle="lg" color="fg.muted" lineHeight="1.7">
            It's built for the solo developer who wants to offer a few supporting APIs alongside
            their product, but doesn't have the budget or time for a big API gateway.
          </Text>
        </Stack>
        <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap="6">
          {FIT.map((fit) => (
            <Box
              key={fit.title}
              borderWidth="1px"
              borderColor={fit.good ? "green.800" : "border"}
              rounded="2xl"
              bg="bg.panel"
              p={{ base: 5, md: 7 }}
            >
              <Heading as="h3" textStyle="lg" fontWeight="semibold" color="fg.strong" mb="4">
                {fit.title}
              </Heading>
              <Stack as="ul" gap="3" listStyleType="none">
                {fit.items.map((item) => (
                  <HStack as="li" key={item} gap="3" align="start">
                    <Flex
                      boxSize="5"
                      mt="0.5"
                      flexShrink="0"
                      rounded="full"
                      align="center"
                      justify="center"
                      bg={fit.good ? "green.900" : "red.950"}
                      color={fit.good ? "green.300" : "red.300"}
                      fontSize="xs"
                    >
                      {fit.good ? <LuCheck aria-label="Yes" /> : <LuX aria-label="No" />}
                    </Flex>
                    <Text color="fg">{item}</Text>
                  </HStack>
                ))}
              </Stack>
            </Box>
          ))}
        </Grid>
        <Collapsible.Root mt={{ base: 14, md: 20 }}>
          <Collapsible.Trigger asChild>
            <Button variant="solid" size="lg">
              Show me some use cases...
              <Collapsible.Indicator transition="transform 0.2s" _open={{ transform: "rotate(180deg)" }}>
                <LuChevronDown />
              </Collapsible.Indicator>
            </Button>
          </Collapsible.Trigger>
          <Collapsible.Content pt="6">
          <Stack my="4">

            <Text>In all of the use cases below the assumptions are:</Text>
            <List.Root ps="5">
              <List.Item>your software is run <i>by your users</i></List.Item>
              <List.Item>you don't already have some form of centralized user management</List.Item>
            </List.Root>
            </Stack>
            <Tabs.Root defaultValue={USE_CASES[0].title} variant="line">
              <Tabs.List>
                {USE_CASES.map((useCase) => (
                  <Tabs.Trigger key={useCase.title} value={useCase.title}>
                    {useCase.title}
                  </Tabs.Trigger>
                ))}
              </Tabs.List>
              {USE_CASES.map((useCase) => (
                <Tabs.Content key={useCase.title} value={useCase.title} color="fg" lineHeight="1.7" p={{ base: 5, md: 7 }}>
                  {useCase.content}
                </Tabs.Content>
              ))}
            </Tabs.Root>
          </Collapsible.Content>
        </Collapsible.Root>
      </Container>
    </Box>
  );
}

const USE_CASES: { title: string; content: ReactNode }[] = [
  { title: "Canary Service for Testers", content: (
    <Stack>
      <Box>You built a new API that extends your product. Before paying for production hosting, you want to know if users find it useful and how it handles real load. So you host it in your homelab at <Text fontFamily="mono" display="inline">cool.foo.app</Text>.</Box>
      <Box>Your app's Discord server has plenty of users eager to test it. But how do you give them access?</Box>
      <List.Root ps="5">
        <List.Item>put it on an obscure subdomain and hope no one finds it?</List.Item>
        <List.Item>add them to your authentik instance? That's for you and your Jellyfin friends.</List.Item>
        <List.Item>hardcode a few API keys in reverse proxy middleware? Then track them forever and hope they never leak.</List.Item>
      </List.Root>
      <Span
        mt="3"
        rounded="2xl"
        bg="bg.emphasized"
        p={{ base: 3, md: 5 }}
      >
        <strong>Using Limentinus:</strong>

        <List.Root ps="5">
          <List.Item>Create a Discord OAuth app and add Discord as a <strong>Connection</strong></List.Item>
          <List.Item><Box>Add a Discord <strong>Requirement Profile</strong> where users must:</Box>
            <List.Root ps="5">
              <List.Item>be in your Discord server</List.Item>
              <List.Item><Box>have the <Text fontFamily="mono" display="inline">Testing</Text> role</Box></List.Item>
            </List.Root>
          </List.Item>
          <List.Item>Add a <strong>Service</strong> for <Text fontFamily="mono" display="inline">cool.foo.app</Text> and use Limentinus as your reverse proxy's forward auth</List.Item>
        </List.Root>
        <Stack mt="2">
          <Box>Now testers sign up, connect Discord, create their own API keys and use your canary API. You only share the sign-up link and the endpoint.</Box>
        </Stack>
      </Span>
    </Stack>
  ) },
    { title: "Perkful API", content: (
    <Stack>
      <Box>Your app has an expensive feature: AI inference, image generation, or a paid third-party API. Many users lack the hardware to run it, or the cost is too high for one person but cheap when shared.</Box>
      <Box>You want to host it for them, but a free, open API would get abused and cost you money.</Box>
      <List.Root ps="5">
        <List.Item>the API is simple. Building a whole user management back/frontend just for auth is overkill.</List.Item>
        <List.Item>you'd like to reward your sponsors with access. But they donate through Github Sponsors, OpenCollective <i>and</i> Patreon. Wiring up <i>one</i> is doable, but all three?</List.Item>
      </List.Root>
      <Span
        mt="3"
        rounded="2xl"
        bg="bg.emphasized"
        p={{ base: 3, md: 5 }}
      >
        <strong>Using Limentinus:</strong>

        <List.Root ps="5">
          <List.Item>Create OAuth apps and add Github, OpenCollective and Patreon as <strong>Connections</strong></List.Item>
          <List.Item>Add a <strong>Requirement Profile</strong> for each: users must be <strong>currently backing</strong> your project, worth <strong>1 strong point</strong></List.Item>
          <List.Item>Add a <strong>Service</strong> for your feature's API that requires <strong>1 strong point</strong>, and use Limentinus as your reverse proxy's forward auth</List.Item>
        </List.Root>
        <Stack mt="2">
          <Box>Now anyone backing you on <i>any</i> platform can sign up, create their own API keys and use the feature. You manage nothing.</Box>
        </Stack>
      </Span>
    </Stack>
  ) },
  { title: "Trusted Open API", content: (
    <Stack>
      <Box>You want to give your community open access to a resource, like a <Link href="https://musicbrainz.org/">Musicbrainz</Link> mirror. But it's for <i>real</i> people, not bots and scrapers.</Box>
      <List.Root ps="5">
        <List.Item>you're one person giving back in your spare time. Building user management isn't feasible.</List.Item>
        <List.Item>an out-of-the-box solution might work, but you don't want to spend your time vetting every new user.</List.Item>
      </List.Root>
      <Span
        mt="3"
        rounded="2xl"
        bg="bg.emphasized"
        p={{ base: 3, md: 5 }}
      >
        <strong>Using Limentinus:</strong>

        <List.Root ps="5">
          <List.Item>Add Github, Gitlab and Codeberg as <strong>Connections</strong>, with a <strong>weak</strong> <strong>Requirement Profile</strong> on each: account at least <strong>two years old</strong></List.Item>
          <List.Item>Add OpenCollective as a <strong>Connection</strong>, and give it and Github a <strong>strong</strong> <strong>Requirement Profile</strong>: account has <strong>ever backed</strong> <i>someone</i> financially</List.Item>
          <List.Item>Add a <strong>Service</strong> for your API that requires <strong>2 weak points</strong> and <strong>1 strong point</strong>, and use Limentinus as your reverse proxy's forward auth</List.Item>
        </List.Root>
        <Stack mt="2">
          <Box>Now a user needs two code forge accounts at least two years old, <strong>and</strong> must have financially backed someone on Github or OpenCollective.</Box>
          <Box>The financial signal, specifically, is a big ask for bots and scrapers. You can now be reasonbly confident a trusted user is a real person.</Box>
          <Box>As an additional measure you could add a community-specific OIDC provider to boost the strong signal even more.</Box>
        </Stack>
      </Span>
    </Stack>
  ) }
];

const FAQ: { question: ReactNode; answer: ReactNode }[] = [
  { question: "Should I use this over APISIX?", answer: (
    <Stack>
      <Box>Apache <Link href="https://apisix.apache.org/">APISIX</Link> is an <i>excellent</i> API Gatway and was partially the inspiration for Limentinus.</Box>
      <Box>If you don't explicitly need the automated reputation building Limentinus brings, or APISIX fits well into your existing stack, you should definitely stick with it. It's much more featureful as an actual API Gateway.</Box>
      </Stack>
  ) },
  { question: "Will Limentinus prevent all bot/spam signups?", answer: (
    <Stack>
      <Box><strong>Unlikely.</strong> The goal of the built-in signup security features is to make spam and bot usage <i>harder</i> and not worth the effort for the bad actor but it won't stop a determined actor from signing up.</Box>
      <Box>If you need active threat protection or more sophisticated threat tracking you should consider protecting your web server (and Limentinus) with <Link href="https://www.crowdsec.net/">Crowdsec</Link>.</Box>
    </Stack>
  ) },
  { question: "Does the reputation system really prevent abuse of my services by bad actors?", answer: (
    <Stack>
      <Box>The answer is <strong>it depends on you!</strong></Box>
      <Box>Some requirements, like account age or recent activity, can be faked on some providers or accounts that meet those requirements can be bought.</Box>
      <Box>Others, like Discord server/role requirement or active Patreon subscriber to your project, are not fakeable and require much more effort by a bad actor to acquire.</Box>
      <Box>It's up to you to set the requirements and threshold needed for trustworthiness, so the probability of abuse is entirely within your power to control.</Box>
    </Stack>
  ) },
    { question: "Why doesn't Limentinus have feature X from this other API Gateway or iDP product?", answer: (
    <Stack>
      <Box>Limentinus is designed to be a <i>very thin</i> API Gateway-like application.</Box>
      <Box>It's written with the self-hosted community in mind and so leans on other, self-hosted solutions to fill in the features. These other solutions provide <i>much</i> more comprehensive functionality already so Limentimus does not try to reinvent the wheel.</Box>
      <Box>See the <Link href="">Third Party Solutions</Link> documentation for software that can augment your Limentimus deployment.</Box>
      </Stack>
  ) },
];

function Faq() {
  return (
    <Box as="section" aria-labelledby="faq" borderTopWidth="1px" borderColor="border">
      <Container maxW="7xl" py={{ base: 16, md: 24 }}>
        <Heading
          id="faq"
          as="h2"
          fontSize={{ base: "3xl", md: "4xl" }}
          letterSpacing="-0.02em"
          color="fg.strong"
          mb={{ base: 8, md: 12 }}
        >
          Frequently asked questions
        </Heading>
        <Accordion.Root collapsible multiple maxW="3xl" variant="plain">
          {FAQ.map((item, i) => (
            <Accordion.Item key={i} value={String(i)} borderTopWidth="1px" borderColor="border">
              <Accordion.ItemTrigger py="5" cursor="pointer">
                <Text flex="1" textStyle="lg" fontWeight="medium" color="fg.strong">
                  {item.question}
                </Text>
                <Accordion.ItemIndicator />
              </Accordion.ItemTrigger>
              <Accordion.ItemContent>
                <Accordion.ItemBody pb="6" color="fg.muted" lineHeight="1.7">
                  {item.answer}
                </Accordion.ItemBody>
              </Accordion.ItemContent>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </Container>
    </Box>
  );
}

function Footer() {
  return (
    <Box as="footer" borderTopWidth="1px" borderColor="border" bg="bg.sunken">
      <Container maxW="7xl" py="10">
        <Flex gap="6" justify="space-between" align={{ base: "start", md: "center" }} direction={{ base: "column", md: "row" }}>
          <Stack gap="1">
            <HStack gap="2.5">
              <Logo />
              <Text fontWeight="semibold" color="fg.strong">
                Limentinus
              </Text>
            </HStack>
            <Text textStyle="sm" color="fg.muted">
            </Text>
          </Stack>
          <HStack gap="6" textStyle="sm">
            <Link href={DOCS_URL} color="fg">
              Docs
            </Link>
            <Link href={GITHUB_URL} color="fg">
              GitHub
            </Link>
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
}

export function Landing() {
  return (
    <ChakraProvider value={system}>
      <Header />
      <Box as="main">
        <Hero />
        <HowItWorks />
        <Features />
        <WhyUse />
        <Faq />
      </Box>
      <Footer />
    </ChakraProvider>
  );
}
