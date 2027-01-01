/**
 * AIRA AI — Bilingual content (English / বাংলা)
 * --------------------------------------------
 * English is the source/default language. Every visible string on the site is
 * addressed by a dotted key; app.js applies the selected language to elements
 * carrying data-i18n, data-i18n-aria, data-i18n-placeholder or data-i18n-title.
 */
(function () {
  "use strict";

  var en = {
    meta: {
      title: "AIRA AI — Your Intelligent AI Companion | Android Personal AI Assistant",
      description: "Meet AIRA AI, a voice-first Android assistant. Explore live voice, on-device wake-word activation, supported phone controls, app launching, and permission-based screen control. Persistent memory is in development."
    },

    a11y: {
      skip: "Skip to main content",
      home: "AIRA AI — home",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      langLabel: "Choose language",
      primaryNav: "Primary navigation",
      footerNav: "Footer navigation",
      backToTop: "Back to top",
      opensNewTab: "Opens in a new tab"
    },

    nav: {
      features: "Features",
      neural: "Neural Core",
      about: "About",
      app: "App",
      pricing: "Pricing",
      roadmap: "Roadmap",
      faq: "FAQ",
      contact: "Contact",
      get: "View Pricing",
      updates: "Updates",
      developer: "Developer",
      feedback: "Feedback",
      home: "Home",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions"
    },

    common: {
      placeholder: "Placeholder",
      pending: "Pending verification",
      backHome: "Back to AIRA AI"
    },

    status: {
      available: "Available",
      dev: "In Development",
      soon: "Coming Soon"
    },

    hero: {
      eyebrow: "Personal AI assistant · Built for Android",
      titleA: "Meet AIRA AI —",
      titleB: "Your Intelligent AI Companion.",
      subtitle: "AIRA AI is a voice-first Android assistant. Speak to AIRA for supported phone actions, alarms and timers, app launching, and screen control when enabled — without a text-chat interface. Persistent memory is in development.",
      explore: "Explore Features",
      download: "Download AIRA",
      contact: "Contact Us",
      meta1: "Android-first",
      meta2: "Voice-first",
      meta3: "System Controls",
      stageLabel: "AIRA Neural Core",
      stageHint: "A living network of capability",
      chipVoice: "Voice",
      chipMemory: "Memory",
      chipTools: "Tools",
      chipTasks: "Tasks",
      scroll: "Scroll to explore",
      ticker: {
        chat: "Voice-led Dashboard",
        voice: "Voice Assistant",
        memory: "AI Memory",
        tasks: "Alarms & Timers",
        tools: "System Controls",
        apps: "App Launching",
        whatsapp: "WhatsApp Assistance",
        vision: "Screen Control"
      }
    },

    features: {
      eyebrow: "Capabilities",
      title: "One companion. Many ways to move your day forward.",
      lead: "From a spoken question to a supported phone action, AIRA is designed to help throughout your day. Features still in development are clearly labeled.",
      filterLabel: "Filter features by availability",
      all: "All features",
      legend: "Availability note: features marked In Development or Coming Soon are not yet fully available. Feature availability may vary by app version and region.",
      showing: "Showing {shown} of {total} features",
      benefits: "Why it helps"
    },

    f1: {
      name: "Voice Interaction",
      desc: "Speak naturally to AIRA to ask questions and request supported actions. AIRA is designed around voice interaction; this app does not provide text chat.",
      b1: "Clear, context-aware replies",
      b2: "Help with writing, learning, and planning",
      b3: "Hands-free voice interaction"
    },

    f2: {
      name: "Offline Wake Word",
      desc: "Enable local Vosk wake-word detection to activate AIRA hands-free. Wake phrases are processed on the device; after activation, a live voice session connects to Gemini Live.",
      b1: "On-device wake-word detection",
      b2: "Hands-free activation when enabled",
      b3: "Turn wake-word mode on or off in settings"
    },

    f3: {
      name: "AI Memory",
      desc: "Persistent personal memory across sessions is in development. The current app stores preferences and your API key locally, but does not yet provide a verified long-term personal memory system.",
      b1: "Persistent memory is being developed",
      b2: "No claim of cross-session recall yet",
      b3: "Future user-controlled context"
    },

    f4: {
      name: "Alarms & Timers",
      desc: "Ask AIRA to prepare an alarm or countdown timer through Android’s Clock app. Open Clock to confirm it was actually saved or started; AIRA does not claim completion without verification.",
      b1: "Set alarms with a spoken request",
      b2: "Start countdown timers",
      b3: "Verify each request in Android Clock"
    },

    f5: {
      name: "System Controls",
      desc: "Use supported voice commands to adjust media volume, control playback, toggle the flashlight, open supported apps or URLs, and request phone calls with confirmation where needed.",
      b1: "Volume, media and flashlight controls",
      b2: "Open supported apps and web links",
      b3: "Confirm calls and risky actions"
    },

    f6: {
      name: "Neural Agent Architecture",
      desc: "AIRA’s agent layer is being built to coordinate specialized capabilities — voice, memory, tasks, tools, apps, and messaging — around a single goal. It is shown here as a transparent architecture preview, not a finished release.",
      b1: "Shared context across capabilities",
      b2: "Coordinated, goal-focused workflows",
      b3: "Designed for transparent handoffs",
      tag: "Architecture preview"
    },

    f7: {
      name: "App Launching",
      desc: "Move from intent to the right app with less tapping. AIRA can open supported Android applications when you ask, helping you get to the screen you need without hunting through your home screen.",
      b1: "Open supported apps by request",
      b2: "Fewer taps to get started",
      b3: "Useful when your hands are full"
    },

    f8: {
      name: "WhatsApp Assistance",
      desc: "With Android Accessibility enabled, AIRA can use supported screen-control steps to prepare a WhatsApp message for your review. Check the recipient and text, then tap Send yourself; availability depends on WhatsApp’s screen layout and permissions.",
      b1: "Prepare a draft by voice",
      b2: "Review the recipient and message",
      b3: "You send it manually"
    },

    f9: {
      name: "Screen Control",
      desc: "With Accessibility explicitly enabled, AIRA can inspect visible screen labels and perform supported taps, text entry, scrolling and navigation. Identified sensitive fields are masked and known financial or credential apps are blocked. This is screen-element control, not image-based visual understanding.",
      b1: "Requires Accessibility permission you enable",
      b2: "Inspect and interact with supported screens",
      b3: "Sensitive apps and inputs are protected"
    },

    f10: {
      name: "Future AI Capabilities",
      desc: "AIRA is a product in motion. The road ahead explores richer multimodal understanding, more proactive help, deeper automation, and smarter on-device experiences. These are exploratory directions, not released features or dated promises.",
      b1: "Multimodal understanding",
      b2: "More proactive assistance",
      b3: "Deeper everyday automation"
    },

    demo: {
      chat: {
        user: "Plan a relaxed weekend in Dhaka",
        ai: "Here’s a simple two-day plan with food stops, quiet places, and time to rest.",
        input: "Tap to speak to AIRA",
        chip: "Context carried"
      },
      voice: {
        state: "Listening…",
        line: "“Set an alarm for 8 PM.”"
      },
      memory: {
        m1: "Prefers short, clear answers",
        m2: "Working on an Android app",
        m3: "Evening reminders work best",
        tag: "In Development"
      },
      tasks: {
        t1: "Alarm request · 7:30 AM",
        t2: "Timer request · 15 minutes",
        t3: "Verify in Clock",
        done: "Sent to Clock",
        next: "Check"
      },
      tools: {
        volume: "Volume",
        media: "Media",
        flashlight: "Flashlight",
        call: "Call",
        alarms: "Alarms",
        openUrl: "Open URL"
      },
      apps: {
        phone: "Phone",
        camera: "Camera",
        maps: "Maps",
        music: "Music",
        notes: "Notes",
        settings: "Settings",
        opening: "Opening…"
      },
      whatsapp: {
        title: "Message draft",
        sub: "Ready for your review",
        bubble: "Hi! I’d like to confirm tomorrow’s appointment at 5 PM.",
        review: "Review first",
        open: "Open WhatsApp ↗"
      },
      vision: {
        lock: "Accessibility required",
        note: "Permission-based"
      },
      future: {
        c1: "Multimodal understanding",
        c2: "Proactive assistance",
        c3: "Deeper automation",
        c4: "On-device intelligence",
        tag: "Exploratory roadmap"
      }
    },

    neural: {
      eyebrow: "Neural Core",
      title: "A living map of your AI companion.",
      lead: "Eight capability nodes, one connected core. Explore how AIRA’s assistant architecture brings voice, memory, tasks, tools, apps, messaging, and future vision together. Tap a node to see what it does.",
      statusTitle: "Core status",
      statusVoice: "Voice",
      statusMemory: "Memory",
      statusTools: "Tools",
      statusTasks: "Tasks",
      pause: "Pause motion",
      play: "Play motion",
      hint: "Tap a node to explore",
      nodeOf: "Node {n} of {total}",
      stageNote: "Illustrative visualization · Not a live diagnostic",
      activeLabel: "Selected node"
    },

    agents: {
      chat: {
        name: "Voice Interaction Agent",
        role: "Voice Interaction",
        desc: "Handles spoken questions, drafting requests, brainstorming, and voice follow-ups with context.",
        status: "available"
      },
      voice: {
        name: "Voice Agent",
        role: "Voice Assistant",
        desc: "Turns speech into action and replies in a conversational flow, so you can interact without typing.",
        status: "available"
      },
      memory: {
        name: "Memory Agent",
        role: "AI Memory",
        desc: "Persistent cross-session personal memory is in development; the current app stores preferences but not a verified memory profile.",
        status: "dev"
      },
      tasks: {
        name: "Clock Actions Agent",
        role: "Alarms & Timers",
        desc: "Prepares alarm and countdown timer requests through Android Clock; users verify the result in Clock.",
        status: "available"
      },
      tools: {
        name: "System Controls Agent",
        role: "System Controls",
        desc: "Handles supported volume, media, flashlight, app launch, URL opening and confirmed calling actions.",
        status: "available"
      },
      apps: {
        name: "App Launch Agent",
        role: "App Launching",
        desc: "Opens supported Android apps when asked, reducing taps on the way to the screen you need.",
        status: "available"
      },
      whatsapp: {
        name: "WhatsApp Agent",
        role: "WhatsApp Assistance",
        desc: "Uses supported screen-control steps to prepare a WhatsApp message; the user reviews and sends it manually.",
        status: "available"
      },
      vision: {
        name: "Screen Control Agent",
        role: "Screen Control",
        desc: "Inspects visible screen elements and performs supported interactions when Accessibility is enabled; protected apps and sensitive fields are blocked or masked.",
        status: "available"
      }
    },

    about: {
      eyebrow: "About AIRA",
      title: "More than answers. A companion built around your day.",
      lead: "AIRA AI is a voice-led Android assistant for live conversations and supported phone actions. It brings voice, wake-word activation, app launching, system controls, and permission-based screen interaction into one experience; persistent memory is still being developed.",
      p1: "Too many everyday tasks are scattered across apps, notes, and reminders. AIRA was created to close that gap: one intelligent companion that understands what you need and helps you move to the next step.",
      p2: "The vision is simple: an assistant that is genuinely useful, honest about what it can do, and respectful of the person using it. The future roadmap focuses on deeper understanding, smoother automation, and experiences that make Android feel more personal.",
      statement: "Designed with intent. Labeled with honesty.",
      orbit: {
        ask: "Ask",
        plan: "Plan",
        remember: "Remember",
        act: "Act"
      },
      pillars: {
        p1t: "What AIRA is",
        p1d: "A voice-first Android assistant with live Gemini voice sessions, on-device wake-word detection, supported system controls, app launching, screen control, and user-reviewed WhatsApp actions. Persistent memory and broader agent workflows remain in development.",
        p2t: "Why it was created",
        p2d: "To reduce the friction between having an intention and getting it done — and to make helpful AI feel approachable in everyday life, not complicated.",
        p3t: "The vision",
        p3d: "An assistant that understands context, grows more helpful over time, and stays transparent about its abilities and limitations.",
        p4t: "Everyday help",
        p4d: "Use spoken requests to open supported apps, adjust controls, prepare alarms and timers, and navigate supported screens when you enable the required permission."
      }
    },

    app: {
      eyebrow: "Inside AIRA",
      title: "A calm interface for a capable assistant.",
      lead: "Explore AIRA’s live voice experience, on-device wake-word activation, supported phone controls, and app launching. Persistent memory is still in development.",
      previewNote: "Illustrative interface preview — actual app screenshots will be added separately.",
      previewOf: "Preview {n} of {total}",
      tabsLabel: "Choose an interface preview",
      tabs: {
        chat: {
          tab: "Dashboard",
          title: "Your AIRA home dashboard",
          desc: "A quick view of AIRA’s voice assistant, shortcuts, and supported features — designed to help you get started by speaking."
        },
        voice: {
          tab: "Voice",
          title: "Speak naturally with AIRA",
          desc: "A focused voice space for questions, reminders, and hands-free follow-ups."
        },
        tasks: {
          tab: "Clock",
          title: "Alarm and timer requests",
          desc: "AIRA can send supported alarm and timer requests to Android Clock. Open Clock to verify the result."
        },
        memory: {
          tab: "Memory",
          title: "Personal memory in development",
          desc: "This is an illustrative preview of planned memory features. The current build does not yet provide persistent cross-session personal memory."
        }
      },
      dlTitle: "Download AIRA for Android",
      dlLead: "The official Release APK will be available here once the download link has been verified. This site does not distribute unverified builds.",
      dlBtn: "Download APK",
      dlPending: "APK link pending verification",
      meta: {
        version: "Version",
        platform: "Platform",
        minAndroid: "Minimum Android",
        size: "APK size",
        releaseDate: "Release date",
        platformValue: "Android",
        releaseNotes: "Release notes"
      },
      metaNote: "Version details and release notes are placeholders until verified product information is provided."
    },

    phone: {
      ready: "Ready",
      greeting: "Good evening",
      greetingSub: "How can I help today?",
      suggestion1: "Plan my evening",
      suggestion2: "Summarize a note",
      suggestion3: "Set an alarm",
      chatUser: "Voice assistant ready",
      chatAi: "Tap the microphone and speak to AIRA.",
      input: "Tap to speak to AIRA",
      listening: "Listening…",
      voiceLine: "“Set an alarm for 7:30 AM.”",
      voiceHint: "Tap the orb to speak",
      tasksTitle: "Clock",
      task1: "Alarm request · 7:30 AM",
      task2: "Timer request · 15 minutes",
      task3: "Open Clock to verify",
      taskDone1: "Request sent",
      taskDone2: "Verify in Clock",
      taskOpen: "Open Clock",
      memoryTitle: "Memory",
      mem1: "Prefers concise answers",
      mem2: "Planning a weekend trip",
      mem3: "Evening reminders work best",
      memNote: "Personal memory is in development"
    },

    pricing: {
      eyebrow: "Simple launch offer",
      title: "A clear price. A direct conversation.",
      lead: "Review the current AIRA AI offer and contact the developer before making any payment.",
      offer: "Launch offer",
      save: "Save ৳450",
      oneTime: "Current offer price",
      contact: "Ask about the offer",
      step1Title: "Contact first",
      step1Text: "Contact the developer through WhatsApp, Telegram, or email. Confirm availability, the final price, and the purchase instructions before sending money.",
      step2Title: "Pay using the confirmed method",
      step2Text: "After speaking with the developer, you may pay using the bKash, Nagad, or another payment app and method specifically confirmed by the developer. Do not use an unverified number.",
      step3Title: "Send proof and wait for approval",
      step3Text: "Send the transaction ID and payment screenshot privately to the developer. The payment will be checked manually. After approval and once official distribution is cleared, you will receive the website download instructions.",
      safety: "Important: this website does not accept payments directly. Do not send money until the developer confirms that AIRA is cleared for distribution. This static website cannot verify payments or unlock a private download automatically. Never share your payment PIN or OTP. Google’s current Gemini API terms may restrict consumer distribution; this must be clarified before any sale or payment. The APK download will be enabled only after compliance, secure delivery, and release verification are complete.",
      providerTerms: "Review Google Gemini API terms"
    },

    roadmap: {
      eyebrow: "Feature Roadmap",
      title: "Where AIRA is today — and where it’s headed.",
      lead: "A transparent look at what is available now, what is in development, and what is planned next. Timelines are intentionally omitted; roadmap items may change.",
      colNow: "Available now",
      colDev: "In development",
      colSoon: "Coming soon",
      devTitle: "AI Memory & Neural Agent Architecture",
      devText: "Persistent cross-session memory and a coordinated agent layer are in development. The current build does not yet provide a verified long-term memory profile; release timing is not announced.",
      devMeta: "Status: In development",
      soon1Title: "Image-based Visual Understanding",
      soon1Text: "Richer image and camera understanding beyond the current screen-element controls. Not available in the current build.",
      soon2Title: "Future AI capabilities",
      soon2Text: "Exploratory work across multimodal understanding, proactive help, deeper automation, and on-device intelligence.",
      soon2Meta: "Exploratory · No release date",
      note: "Roadmap items are indicative, not commitments or dated promises."
    },

    updates: {
      eyebrow: "Latest Updates",
      title: "What’s new with AIRA.",
      lead: "Announcements about the website, the app, and the next releases will appear here.",
      u1: {
        tag: "Website · Live",
        meta: "Foundation release",
        title: "The official AIRA AI website is live",
        text: "Explore AIRA’s capabilities, see each feature’s current status, tour the neural core, and reach the team from one bilingual home — in English and Bangla."
      },
      u2: {
        tag: "App · Release notes pending",
        meta: "Placeholder",
        title: "AIRA for Android — release details",
        text: "App version information, verified APK download link, and official release notes will be published here once provided and checked."
      }
    },

    developer: {
      eyebrow: "Developer Information",
      title: "Built with intent by an independent creator.",
      text: "AIRA AI is an independent product. Developer profile details are placeholders until the official information is supplied.",
      labels: {
        name: "Developer",
        role: "Role",
        bio: "About the developer"
      },
      cta: "Contact developer"
    },

    contact: {
      eyebrow: "Contact & Social",
      title: "Let’s talk about AIRA.",
      lead: "Questions, ideas, bug reports, or collaboration proposals — choose the channel that works for you. WhatsApp, Telegram, and email are available contact channels. Social profile links will be added when their official URLs are confirmed.",
      whatsapp: {
        label: "WhatsApp",
        desc: "Contact the developer about AIRA, report an issue, or ask a question.",
        action: "Message on WhatsApp",
        message: "Hello AIRA AI team! I’d like to know more about AIRA AI."
      },
      telegram: {
        label: "Telegram",
        desc: "Follow updates or reach out directly.",
        action: "Open Telegram"
      },
      email: {
        label: "Email",
        desc: "Best for detailed feedback, business, or press inquiries.",
        action: "Send an email"
      },
      socialTitle: "Follow AIRA",
      socialNote: "Social profiles are placeholders until official links are added.",
      social: {
        x: "X (Twitter)",
        instagram: "Instagram",
        youtube: "YouTube",
        linkedin: "LinkedIn",
        github: "GitHub"
      },
      feedback: {
        title: "Share feedback",
        lead: "Tell us what you think, what’s missing, or what could be better. This form prepares an email in your own mail app — nothing is stored on this website.",
        name: "Your name",
        namePh: "e.g. Ayesha Rahman",
        email: "Email address",
        emailPh: "you@example.com",
        topic: "Topic",
        topicPh: "Choose a topic",
        topicGeneral: "General question",
        topicFeature: "Feature request",
        topicBug: "Bug report",
        topicFeedback: "Website feedback",
        message: "Message",
        messagePh: "Share your thoughts…",
        submit: "Prepare feedback email",
        note: "By continuing, your email app opens with this message ready to send. You decide whether to send it.",
        errName: "Please enter your name.",
        errEmail: "Please enter a valid email address.",
        errTopic: "Please choose a topic.",
        errMessage: "Please write at least 10 characters.",
        errMessageLong: "Please keep your message under 1,000 characters.",
        opening: "Opening your email app…",
        mailSubject: "AIRA AI feedback — {topic}",
        mailName: "Name",
        mailEmail: "Email",
        mailTopic: "Topic",
        mailMessage: "Message"
      }
    },

    faq: {
      eyebrow: "FAQ",
      title: "Questions, answered plainly.",
      lead: "What to know about AIRA AI, its current capabilities, and its release status.",
      ctaTitle: "Still have a question?",
      ctaText: "Reach out through the contact channels or send feedback directly.",
      ctaBtn: "Contact us",
      items: [
        {
          q: "What is AIRA AI?",
          a: "AIRA AI is a voice-first Android assistant. Users speak to AIRA; the app does not offer text chat. Current source supports live voice, offline wake-word activation, supported phone controls, app launching, screen control with Accessibility, and user-reviewed WhatsApp actions. Persistent memory and the broader agent system remain in development."
        },
        {
          q: "What can AIRA AI do?",
          a: "AIRA can answer spoken questions, activate through the on-device wake-word engine when enabled, adjust supported phone controls, open apps and URLs, prepare alarm/timer requests through Android Clock, inspect and interact with supported screens when Accessibility is enabled, and prepare WhatsApp drafts for you to review. You must verify Clock requests and send messages yourself. Persistent memory and the Neural Agent Architecture are in development."
        },
        {
          q: "Is AIRA AI available for Android?",
          a: "Yes — AIRA AI is built for Android. This website is ready to host the official Release APK, but the verified download link has not been added yet. Until it appears here, no APK is being distributed through this site."
        },
        {
          q: "Is AIRA AI free?",
          a: "AIRA AI is currently listed with a launch offer of ৳1,000 (reference price ৳1,450). Contact the developer on WhatsApp to confirm availability and payment instructions. This website does not process payments or deliver APK files automatically."
        },
        {
          q: "How can I download AIRA AI?",
          a: "Once the verified Release APK link is published, use the “Download APK” button in the App section. Install only from the official link on this website, and avoid modified or repackaged APK files from unknown sources."
        },
        {
          q: "How does AIRA AI protect user privacy?",
          a: "The current Android source has been reviewed and the Privacy Policy lists its declared permissions and known data flows. This is a source-code disclosure, not a completed device audit. Microphone audio and, when requested, screen context can be sent to Google Gemini. Google’s data handling depends on whether the user’s API project is Unpaid or Paid; review the Privacy Policy and Google terms before use."
        },
        {
          q: "How can I contact the developer?",
          a: "Use the WhatsApp, Telegram, or email buttons in the Contact section, or send feedback through the form. WhatsApp, Telegram, and email are available contact channels."
        }
      ]
    },

    footer: {
      tagline: "A personal AI companion for Android — built to help you think, plan, and get things done.",
      explore: "Explore",
      more: "More",
      connect: "Connect",
      legalTitle: "Legal",
      rights: "© {year} AIRA AI. All rights reserved.",
      built: "Designed for Android · English & বাংলা",
      legal: "Android is a trademark of Google LLC. WhatsApp is a trademark of Meta Platforms, Inc. AIRA AI is an independent product.",
      statusNote: "Feature statuses are labeled honestly. Placeholders are marked until verified details are supplied."
    },

    dialog: {
      close: "Close",
      contact: "Go to Contact",
      copy: "Copy message",
      copied: "Copied to clipboard",
      copyFailed: "Couldn’t copy automatically. Please select and copy the text.",
      placeholderTitle: "This link isn’t ready yet",
      placeholderGeneric: "This item is still shown as a placeholder. An official detail will be added here soon.",
      wa: "The official WhatsApp number hasn’t been added yet. Once it is configured, this button will open wa.me with a ready-to-send greeting.",
      tg: "The official Telegram profile or channel hasn’t been added yet. Once configured, this button will open the correct Telegram profile.",
      email: "The official email address hasn’t been added yet. Once configured, this button will open your email app with a new message.",
      social: "This social profile hasn’t been added yet. Official AIRA AI social links will appear here once they are ready.",
      download: "The verified Release APK link hasn’t been added yet. A download will be available here after the release build has been verified. No unverified APK is distributed through this site.",
      feedbackTitle: "Your feedback is ready",
      feedbackBody: "The official email address isn’t configured yet, so your email app couldn’t be opened automatically. Copy your message below and send it once a contact channel is available.",
      feedbackCopy: "Copy feedback",
      feedbackCopied: "Feedback copied to clipboard"
    },

    legal: {
      effective: "Last updated: {date}",
      toc: "On this page",
      disclaimerTitle: "Before publishing",
      privacyDisclaimer: "This policy is a good-faith disclosure for the current website and is not legal advice. Have it reviewed before publishing.",
      termsDisclaimer: "These terms are a general template for the current website and are not legal advice. Have them reviewed before publishing."
    },

    privacy: {
      metaTitle: "Privacy Policy — AIRA AI",
      metaDesc: "How the AIRA AI website handles information, what is stored in your browser, and what still needs to be documented for the Android app.",
      title: "Privacy Policy",
      intro: "This policy explains how the AIRA AI website handles information. It describes only what is currently true and clearly marks what still needs to be finalized.",
      s1t: "1. Scope",
      s1p: "This policy covers the AIRA AI website and the current Android app source (version 1.1.0). App details below are based on source-code review and should be checked against the final APK and actual device behavior before wider distribution.",
      s2t: "2. Information this website handles",
      s2p: "This is a static website. It does not require an account, and it does not use analytics, advertising networks, or tracking cookies.",
      s2l1: "Language and motion preferences are saved in your browser’s local storage so the site remembers your choices. They are not sent to us.",
      s2l2: "If the site is hosted by a third-party provider, that provider may process standard technical logs (such as IP address, browser type, and request time) for security and reliability under its own policy.",
      s3t: "3. Feedback form",
      s3p: "The feedback form does not send data to an AIRA AI server. When you submit it, your device prepares an email in your own email app; nothing is sent until you choose to send it. If the official email address has not been configured, the site offers to copy your prepared message instead.",
      s4t: "4. Contact links and social platforms",
      s4p: "WhatsApp, Telegram, email, and social media buttons open third-party services. Their privacy policies and terms apply to anything you do there. Information you choose to send through an official AIRA AI channel is handled according to the practices of the platform you use and the developer’s response process.",
      s5t: "5. AIRA Android app privacy",
      s5p: "The current Android source declares the permissions and uses described below. These details are based on the repository source, not a completed physical-device privacy audit.",
      s5ph: "The app requests microphone, internet, notification, foreground-service, wake-lock, contacts and phone-call permissions. Phone-control features also require the user to enable Android Accessibility manually. Review each permission prompt and enable only the features you want. The app source is still subject to change; this notice must be rechecked against the final Release APK.",
      s5l1: "Permissions declared in the source: INTERNET, RECORD_AUDIO, MODIFY_AUDIO_SETTINGS, WAKE_LOCK, POST_NOTIFICATIONS, FOREGROUND_SERVICE, FOREGROUND_SERVICE_MICROPHONE, READ_CONTACTS and CALL_PHONE. Accessibility access is separately enabled by the user in Android Settings.",
      s5l2: "Microphone and AI: the Vosk wake-word engine processes wake phrases on the device. During a live voice session, microphone audio is streamed over a WebSocket connection to Google’s Gemini Live API using the API key entered by the user. The key is stored in Android encrypted preferences. App settings such as name, language, voice, wake-word preference and theme are stored in private app preferences.",
      s5l3: "Screen and contacts: if Accessibility is enabled and the user asks AIRA to inspect the screen, the app reads visible text and labels from the active window. Sensitive fields are masked and known financial or credential apps are blocked. The screen snapshot is sent to Gemini as tool context. Contacts are read locally to resolve an exact saved name after call confirmation. If CALL_PHONE is not already granted, the app opens the dialer and the user must tap Call.",
      s5l4: "Google data handling: Google distinguishes Unpaid and Paid Gemini API services. Under Unpaid Services, submitted content and generated responses may be used to improve Google products, and human reviewers may read or process API inputs and outputs. Under Paid Services, prompts and responses are not used to improve products, but may be logged for a limited period for safety and legal requirements. Do not submit sensitive, confidential or personal information when using Unpaid Services.",
      s5l5: "Google’s current Gemini API terms require users to be at least 18 and describe the API as intended for professional or business use, not consumer use. AIRA’s planned public distribution model must be checked against these requirements before sales or broad release.",
      googleTerms: "Gemini API Additional Terms",
      googlePrivacy: "Google Privacy Policy",
      providerDocs: "Third-party provider documents:",
      s6t: "6. Your choices",
      s6p: "You can clear stored language and motion preferences at any time by clearing this site’s data in your browser. You can choose not to use third-party contact links or the email-based feedback form.",
      s7t: "7. Changes to this policy",
      s7p: "If this policy changes, the updated version will be posted on this page with a new effective date. Material changes should be reviewed before they take effect.",
      s8t: "8. Contact",
      s8p: "For privacy questions, use the contact channels in the Contact section of the homepage. WhatsApp, Telegram, and email are listed in the Contact section."
    },

    terms: {
      metaTitle: "Terms & Conditions — AIRA AI",
      metaDesc: "The terms that apply to the AIRA AI informational website, including feature availability, placeholders, third-party links, and responsible use.",
      title: "Terms & Conditions",
      intro: "By accessing or using the AIRA AI website, you agree to these Terms & Conditions. If you do not agree, please do not use the site.",
      s1t: "1. Informational purpose",
      s1p: "This website provides information about AIRA AI, a personal AI assistant for Android. Content is provided for general information and may be updated, corrected, or changed without notice.",
      s2t: "2. Feature availability and placeholders",
      s2p: "Feature statuses (Available, In Development, Coming Soon) describe the current plan and do not guarantee that a feature will be released on a particular date or at all. Version details, release notes, download links, screenshots, social links, developer details, and other items marked as pending are not final offers or commitments.",
      s3t: "3. Pricing and payments",
      s3p: "The current website offer is ৳1,000 (reference price ৳1,450). The website does not process payments or collect billing details. Buyers must contact the developer to confirm availability and verified payment instructions. Never share a payment PIN or OTP.",
      googleTerms: "Google Gemini API Additional Terms",
      s4t: "4. Downloads and third-party services",
      s4p: "When an official APK link is provided, downloads may be subject to additional terms or platform rules. WhatsApp, Telegram, email, social networks, and other third-party services are governed by their own terms and privacy policies. If AIRA uses Google Gemini API, users must follow Google’s Gemini API Additional Terms. The current terms require users to be at least 18 and restrict API use to professional or business purposes, not consumer use. Check the current terms before using Gemini-powered features.",
      s5t: "5. AI outputs and responsible use",
      s5p: "AI assistants can make mistakes or produce incomplete or inaccurate information. Verify important details before relying on AI output, especially for medical, legal, financial, or safety-related matters. You are responsible for how you use AIRA AI and any content you submit.",
      s6t: "6. Acceptable use",
      s6p: "You agree to use this website lawfully and respectfully. In particular:",
      s6l1: "Do not use this website for unlawful purposes or in a way that harms others.",
      s6l2: "Do not attempt to disrupt, overload, or gain unauthorized access to the site or its infrastructure.",
      s6l3: "Do not misrepresent affiliation with AIRA AI or redistribute modified APK files as official releases.",
      s7t: "7. Intellectual property",
      s7p: "The AIRA AI name, logo, visual design, written content, and website code are part of the AIRA AI project and are protected by applicable law, except for third-party trademarks and open-source assets. Fonts are used under the SIL Open Font License. You may not copy or redistribute site content as your own without permission.",
      s8t: "8. Disclaimer and limitation of liability",
      s8p: "The website is provided “as is” and “as available” without warranties of any kind, to the extent permitted by law. AIRA AI and its developer are not liable for indirect or consequential losses arising from use of, or inability to use, the website or third-party links.",
      s9t: "9. Changes to these terms",
      s9p: "We may update these terms as the website and product evolve. Continued use of the site after changes are posted means you accept the revised terms.",
      s10t: "10. Contact",
      s10p: "Questions about these terms can be sent through the WhatsApp, Telegram, or email contact channels listed on the homepage.",
      trademark: "Android is a trademark of Google LLC. WhatsApp is a trademark of Meta Platforms, Inc. AIRA AI is an independent product and is not affiliated with or endorsed by these companies."
    },

    notFound: {
      metaTitle: "Page not found — AIRA AI",
      title: "Lost in the network.",
      text: "The page you were looking for doesn’t exist or may have moved. Let’s get you back to AIRA.",
      cta: "Return to homepage"
    }
  };

  var bn = {
    meta: {
      title: "AIRA AI — আপনার বুদ্ধিমান AI সঙ্গী | Android পার্সোনাল AI অ্যাসিস্ট্যান্ট",
      description: "AIRA AI-র সাথে পরিচিত হোন—Android-এর voice-first অ্যাসিস্ট্যান্ট। লাইভ ভয়েস, ডিভাইসে wake-word সক্রিয়করণ, সমর্থিত ফোন কন্ট্রোল, অ্যাপ লঞ্চিং ও অনুমতিভিত্তিক স্ক্রিন কন্ট্রোল দেখুন। স্থায়ী মেমোরি উন্নয়নাধীন।"
    },

    a11y: {
      skip: "মূল বিষয়বস্তুতে যান",
      home: "AIRA AI — হোম",
      openMenu: "নেভিগেশন মেনু খুলুন",
      closeMenu: "নেভিগেশন মেনু বন্ধ করুন",
      langLabel: "ভাষা নির্বাচন করুন",
      primaryNav: "প্রধান নেভিগেশন",
      footerNav: "ফুটার নেভিগেশন",
      backToTop: "উপরে ফিরে যান",
      opensNewTab: "নতুন ট্যাবে খুলবে"
    },

    nav: {
      features: "ফিচার",
      neural: "নিউরাল কোর",
      about: "পরিচিতি",
      app: "অ্যাপ",
      pricing: "মূল্য",
      roadmap: "রোডম্যাপ",
      faq: "প্রশ্নোত্তর",
      contact: "যোগাযোগ",
      get: "মূল্য দেখুন",
      updates: "আপডেট",
      developer: "ডেভেলপার",
      feedback: "ফিডব্যাক",
      home: "হোম",
      privacy: "প্রাইভেসি পলিসি",
      terms: "শর্তাবলি"
    },

    common: {
      placeholder: "প্লেসহোল্ডার",
      pending: "যাচাই বাকি",
      backHome: "AIRA AI-তে ফিরে যান"
    },

    status: {
      available: "উপলব্ধ",
      dev: "উন্নয়নাধীন",
      soon: "শীঘ্রই আসছে"
    },

    hero: {
      eyebrow: "পার্সোনাল AI অ্যাসিস্ট্যান্ট · Android-এর জন্য",
      titleA: "AIRA AI-র সঙ্গে পরিচয় —",
      titleB: "আপনার বুদ্ধিমান AI সঙ্গী।",
      subtitle: "AIRA AI হলো Android-এর voice-first অ্যাসিস্ট্যান্ট। কণ্ঠে সমর্থিত ফোনের কাজ, অ্যালার্ম ও টাইমারের অনুরোধ, অ্যাপ লঞ্চিং এবং অনুমতি চালু থাকলে স্ক্রিন কন্ট্রোল করুন—অ্যাপে টেক্সট চ্যাট নেই। স্থায়ী মেমোরি উন্নয়নাধীন।",
      explore: "ফিচারগুলো দেখুন",
      download: "AIRA ডাউনলোড করুন",
      contact: "যোগাযোগ করুন",
      meta1: "Android-কেন্দ্রিক",
      meta2: "শুধু ভয়েস",
      meta3: "সিস্টেম কন্ট্রোল",
      stageLabel: "AIRA নিউরাল কোর",
      stageHint: "সক্ষমতার এক জীবন্ত নেটওয়ার্ক",
      chipVoice: "ভয়েস",
      chipMemory: "মেমোরি",
      chipTools: "টুলস",
      chipTasks: "টাস্ক",
      scroll: "আরও দেখতে স্ক্রল করুন",
      ticker: {
        chat: "ভয়েস ইন্টারঅ্যাকশন",
        voice: "ভয়েস অ্যাসিস্ট্যান্ট",
        memory: "AI মেমোরি",
        tasks: "অ্যালার্ম ও টাইমার",
        tools: "সিস্টেম কন্ট্রোল",
        apps: "অ্যাপ লঞ্চিং",
        whatsapp: "WhatsApp সহায়তা",
        vision: "স্ক্রিন কন্ট্রোল"
      }
    },

    features: {
      eyebrow: "সক্ষমতাসমূহ",
      title: "এক সঙ্গী। দিনকে এগিয়ে নেওয়ার অনেক উপায়।",
      lead: "কণ্ঠে করা প্রশ্ন থেকে সমর্থিত ফোনের কাজ—দিনের নানা মুহূর্তে সাহায্য করার জন্য AIRA। উন্নয়নাধীন ফিচারগুলো স্পষ্টভাবে চিহ্নিত করা হয়েছে।",
      filterLabel: "Availability অনুযায়ী ফিচার ফিল্টার করুন",
      all: "সব ফিচার",
      legend: "Availability নোট: In Development বা Coming Soon হিসেবে চিহ্নিত ফিচারগুলো এখনো সম্পূর্ণভাবে উপলব্ধ নয়। অ্যাপের ভার্সন ও অঞ্চলভেদে ফিচারের প্রাপ্যতা ভিন্ন হতে পারে।",
      showing: "{total}-টির মধ্যে {shown}টি ফিচার দেখানো হচ্ছে",
      benefits: "কেন উপকারী"
    },

    f1: {
      name: "ভয়েস ইন্টারঅ্যাকশন",
      desc: "স্বাভাবিকভাবে AIRA-র সঙ্গে কণ্ঠে কথা বলে প্রশ্ন করুন এবং সমর্থিত কাজের অনুরোধ করুন। AIRA-র সঙ্গে যোগাযোগ হবে কণ্ঠের মাধ্যমে, টাইপ করে নয়।",
      b1: "স্পষ্ট ও প্রেক্ষাপট-সচেতন উত্তর",
      b2: "লেখা, শেখা ও পরিকল্পনায় সহায়তা",
      b3: "হাত ব্যস্ত থাকলেও ভয়েসে ব্যবহার"
    },

    f2: {
      name: "অফলাইন ওয়েক ওয়ার্ড",
      desc: "লোকাল Vosk wake-word শনাক্তকরণ চালু করে হাত ছাড়াই AIRA সক্রিয় করুন। জাগানোর শব্দ ডিভাইসেই প্রক্রিয়া হয়; সক্রিয় হলে Gemini Live-এর সঙ্গে লাইভ ভয়েস সেশন শুরু হয়।",
      b1: "ডিভাইসেই wake-word শনাক্তকরণ",
      b2: "চালু থাকলে হাত ছাড়াই সক্রিয়করণ",
      b3: "সেটিংস থেকে wake-word চালু বা বন্ধ করুন"
    },

    f3: {
      name: "AI মেমোরি",
      desc: "সেশনজুড়ে ব্যক্তিগত তথ্য মনে রাখার ব্যবস্থা এখনো তৈরি হচ্ছে। বর্তমান অ্যাপ সেটিংস ও API key ডিভাইসে সংরক্ষণ করে, তবে যাচাই করা দীর্ঘমেয়াদি ব্যক্তিগত মেমোরি এখনো দেয় না।",
      b1: "স্থায়ী মেমোরি তৈরি হচ্ছে",
      b2: "এখনো সেশনজুড়ে মনে রাখার দাবি নেই",
      b3: "ভবিষ্যতে ব্যবহারকারী-নিয়ন্ত্রিত প্রেক্ষাপট"
    },

    f4: {
      name: "অ্যালার্ম ও টাইমার",
      desc: "Android Clock অ্যাপের মাধ্যমে অ্যালার্ম বা কাউন্টডাউন টাইমারের অনুরোধ করুন। সত্যিই সংরক্ষিত বা চালু হয়েছে কি না Clock অ্যাপে যাচাই করুন; যাচাই ছাড়া AIRA কাজ সম্পন্ন হয়েছে বলবে না।",
      b1: "কণ্ঠে অ্যালার্মের অনুরোধ",
      b2: "কাউন্টডাউন টাইমার চালু করা",
      b3: "Android Clock-এ ফলাফল যাচাই করুন"
    },

    f5: {
      name: "সিস্টেম কন্ট্রোল",
      desc: "সমর্থিত ভয়েস কমান্ডে মিডিয়া ভলিউম নিয়ন্ত্রণ, প্লেব্যাক চালানো, ফ্ল্যাশলাইট চালু/বন্ধ, সমর্থিত অ্যাপ বা URL খোলা এবং নিশ্চিতকরণসহ ফোন কলের অনুরোধ করা যায়।",
      b1: "ভলিউম, মিডিয়া ও ফ্ল্যাশলাইট নিয়ন্ত্রণ",
      b2: "সমর্থিত অ্যাপ ও ওয়েব লিংক খোলা",
      b3: "কল ও ঝুঁকিপূর্ণ কাজে নিশ্চিতকরণ"
    },

    f6: {
      name: "নিউরাল এজেন্ট আর্কিটেকচার",
      desc: "AIRA-র এজেন্ট লেয়ারটি বিশেষায়িত সক্ষমতাগুলো—ভয়েস, মেমোরি, টাস্ক, টুল, অ্যাপ ও মেসেজিং—একটি লক্ষ্যের চারপাশে সমন্বিত করার জন্য তৈরি হচ্ছে। এটি এখানে স্বচ্ছ একটি আর্কিটেকচার প্রিভিউ হিসেবে দেখানো হচ্ছে, চূড়ান্ত রিলিজ নয়।",
      b1: "সক্ষমতাগুলোর মধ্যে অভিন্ন প্রেক্ষাপট",
      b2: "সমন্বিত ও লক্ষ্যকেন্দ্রিক কাজের ধারা",
      b3: "স্বচ্ছ হ্যান্ডঅফের জন্য পরিকল্পিত",
      tag: "আর্কিটেকচার প্রিভিউ"
    },

    f7: {
      name: "অ্যাপ লঞ্চিং",
      desc: "কম ট্যাপে ইচ্ছা থেকে সঠিক অ্যাপে পৌঁছান। অনুরোধ করলে AIRA সমর্থিত Android অ্যাপ খুলে দিতে পারে—হোম স্ক্রিন খুঁজে না বেড়িয়ে সরাসরি প্রয়োজনীয় স্ক্রিনে পৌঁছান।",
      b1: "অনুরোধে সমর্থিত অ্যাপ খোলা",
      b2: "শুরু করতে কম ট্যাপ",
      b3: "হাত ব্যস্ত থাকলেও কাজে লাগে"
    },

    f8: {
      name: "WhatsApp সহায়তা",
      desc: "Android Accessibility চালু থাকলে AIRA সমর্থিত স্ক্রিন কন্ট্রোল ব্যবহার করে WhatsApp-এ মেসেজের খসড়া তৈরি করতে পারে। প্রাপক ও লেখা যাচাই করে Send আপনাকেই চাপতে হবে; এটি WhatsApp-এর স্ক্রিন ও পারমিশনের ওপর নির্ভর করে।",
      b1: "কণ্ঠে মেসেজের খসড়া তৈরি",
      b2: "প্রাপক ও লেখা যাচাই করুন",
      b3: "আপনিই নিজে পাঠাবেন"
    },

    f9: {
      name: "স্ক্রিন কন্ট্রোল",
      desc: "Accessibility স্পষ্টভাবে চালু থাকলে AIRA স্ক্রিনের দৃশ্যমান লেবেল পড়তে এবং সমর্থিত ট্যাপ, লেখা, স্ক্রল ও নেভিগেশন করতে পারে। শনাক্ত করা সংবেদনশীল ফিল্ড আড়াল করা হয় এবং পরিচিত আর্থিক বা credential অ্যাপ ব্লক করা হয়। এটি স্ক্রিনের উপাদান নিয়ন্ত্রণ, ছবি দেখে বোঝা নয়।",
      b1: "আপনার চালু করা Accessibility অনুমতি প্রয়োজন",
      b2: "সমর্থিত স্ক্রিন পড়া ও ব্যবহার করা",
      b3: "সংবেদনশীল অ্যাপ ও ইনপুট সুরক্ষিত"
    },

    f10: {
      name: "ভবিষ্যতের AI সক্ষমতা",
      desc: "AIRA একটি এগিয়ে চলা প্রোডাক্ট। সামনের পথে আরও সমৃদ্ধ মাল্টিমোডাল বোঝাপড়া, আরও সক্রিয় সহায়তা, গভীর অটোমেশন এবং বুদ্ধিমান অন-ডিভাইস অভিজ্ঞতার সম্ভাবনা রয়েছে। এগুলো অনুসন্ধানমূলক দিক—প্রকাশিত ফিচার বা নির্দিষ্ট সময়ের প্রতিশ্রুতি নয়।",
      b1: "মাল্টিমোডাল বোঝাপড়া",
      b2: "আরও সক্রিয় সহায়তা",
      b3: "আরও গভীর দৈনন্দিন অটোমেশন"
    },

    demo: {
      chat: {
        user: "ঢাকায় আরামদায়ক এক সপ্তাহান্তের পরিকল্পনা করো",
        ai: "খাবারের জায়গা, শান্ত পরিবেশ আর বিশ্রামের সময়সহ সহজ দুই দিনের একটি পরিকল্পনা এখানে।",
        input: "AIRA-কে যা কিছু জিজ্ঞাসা করুন…",
        chip: "প্রেক্ষাপট মনে রাখে"
      },
      voice: {
        state: "শুনছে…",
        line: "“রাত ৮টার জন্য অ্যালার্ম সেট করো।”"
      },
      memory: {
        m1: "সংক্ষিপ্ত ও স্পষ্ট উত্তর পছন্দ",
        m2: "একটি Android অ্যাপ নিয়ে কাজ করছেন",
        m3: "সন্ধ্যার রিমাইন্ডারই বেশি কাজে দেয়",
        tag: "উন্নয়নাধীন"
      },
      tasks: {
        t1: "অ্যালার্ম অনুরোধ · সকাল ৭:৩০",
        t2: "টাইমার অনুরোধ · ১৫ মিনিট",
        t3: "Clock-এ যাচাই করুন",
        done: "Clock-এ পাঠানো",
        next: "যাচাই"
      },
      tools: {
        volume: "ভলিউম",
        media: "মিডিয়া",
        flashlight: "ফ্ল্যাশলাইট",
        call: "কল",
        alarms: "অ্যালার্ম",
        openUrl: "URL খুলুন"
      },
      apps: {
        phone: "ফোন",
        camera: "ক্যামেরা",
        maps: "ম্যাপ",
        music: "মিউজিক",
        notes: "নোট",
        settings: "সেটিংস",
        opening: "খুলছে…"
      },
      whatsapp: {
        title: "মেসেজের খসড়া",
        sub: "আপনার রিভিউয়ের জন্য প্রস্তুত",
        bubble: "হ্যালো! আগামীকাল বিকেল ৫টার অ্যাপয়েন্টমেন্টটি নিশ্চিত করতে চাই।",
        review: "আগে দেখে নিন",
        open: "WhatsApp খুলুন ↗"
      },
      vision: {
        lock: "Accessibility অনুমতি প্রয়োজন",
        note: "অনুমতি সাপেক্ষে"
      },
      future: {
        c1: "মাল্টিমোডাল বোঝাপড়া",
        c2: "সক্রিয় সহায়তা",
        c3: "গভীর অটোমেশন",
        c4: "অন-ডিভাইস বুদ্ধিমত্তা",
        tag: "অনুসন্ধানমূলক রোডম্যাপ"
      }
    },

    neural: {
      eyebrow: "নিউরাল কোর",
      title: "আপনার AI সঙ্গীর এক জীবন্ত মানচিত্র।",
      lead: "আটটি সক্ষমতা নোড, একটিই সংযুক্ত কোর। ভয়েস, মেমোরি, টাস্ক, টুল, অ্যাপ, মেসেজিং ও ভবিষ্যতের ভিশন—AIRA-র অ্যাসিস্ট্যান্ট আর্কিটেকচার কীভাবে এগুলোর সংযোগ ঘটায় তা দেখুন।",
      statusTitle: "কোর স্ট্যাটাস",
      statusVoice: "ভয়েস",
      statusMemory: "মেমোরি",
      statusTools: "টুলস",
      statusTasks: "টাস্ক",
      pause: "অ্যানিমেশন থামান",
      play: "অ্যানিমেশন চালান",
      hint: "জানতে একটি নোডে ট্যাপ করুন",
      nodeOf: "{total}টির মধ্যে নোড {n}",
      stageNote: "চিত্রণমূলক ভিজ্যুয়ালাইজেশন · লাইভ ডায়াগনস্টিক নয়",
      activeLabel: "নির্বাচিত নোড"
    },

    agents: {
      chat: {
        name: "ভয়েস ইন্টারঅ্যাকশন এজেন্ট",
        role: "ভয়েস ইন্টারঅ্যাকশন",
        desc: "কণ্ঠে করা প্রশ্ন বুঝে সমর্থিত কাজের অনুরোধ প্রক্রিয়া করে।",
        status: "available"
      },
      voice: {
        name: "ভয়েস এজেন্ট",
        role: "ভয়েস অ্যাসিস্ট্যান্ট",
        desc: "কণ্ঠের নির্দেশনা বুঝে ভয়েসের মাধ্যমে উত্তর দেয়—টাইপ না করেই ব্যবহার করা যায়।",
        status: "available"
      },
      memory: {
        name: "মেমোরি এজেন্ট",
        role: "AI মেমোরি",
        desc: "সেশনজুড়ে ব্যক্তিগত মেমোরি এখনো তৈরি হচ্ছে; বর্তমান অ্যাপ সেটিংস সংরক্ষণ করে, যাচাই করা মেমোরি প্রোফাইল নয়।",
        status: "dev"
      },
      tasks: {
        name: "Clock অ্যাকশন এজেন্ট",
        role: "অ্যালার্ম ও টাইমার",
        desc: "Android Clock-এর মাধ্যমে অ্যালার্ম ও কাউন্টডাউন টাইমারের অনুরোধ প্রস্তুত করে; ব্যবহারকারী Clock-এ ফলাফল যাচাই করেন।",
        status: "available"
      },
      tools: {
        name: "সিস্টেম কন্ট্রোল এজেন্ট",
        role: "সিস্টেম কন্ট্রোল",
        desc: "সমর্থিত ভলিউম, মিডিয়া, ফ্ল্যাশলাইট, অ্যাপ খোলা, URL খোলা ও নিশ্চিতকরণসহ কলের কাজ করে।",
        status: "available"
      },
      apps: {
        name: "অ্যাপ লঞ্চ এজেন্ট",
        role: "অ্যাপ লঞ্চিং",
        desc: "অনুরোধ করলে সমর্থিত Android অ্যাপ খুলে দেয়, ফলে প্রয়োজনীয় স্ক্রিনে পৌঁছাতে কম ট্যাপ লাগে।",
        status: "available"
      },
      whatsapp: {
        name: "WhatsApp এজেন্ট",
        role: "WhatsApp সহায়তা",
        desc: "মেসেজ প্রস্তুত করে রিভিউয়ের জন্য WhatsApp খুলে দেয়। পাঠানোর নিয়ন্ত্রণ আপনার হাতেই থাকে।",
        status: "available"
      },
      vision: {
        name: "স্ক্রিন কন্ট্রোল এজেন্ট",
        role: "স্ক্রিন কন্ট্রোল",
        desc: "Accessibility চালু থাকলে স্ক্রিনের দৃশ্যমান উপাদান পড়ে ও সমর্থিত কাজ করে; সুরক্ষিত অ্যাপ ও সংবেদনশীল ফিল্ড ব্লক বা আড়াল করা হয়।",
        status: "available"
      }
    },

    about: {
      eyebrow: "AIRA সম্পর্কে",
      title: "শুধু উত্তর নয়—আপনার পুরো দিনকে ঘিরে গড়া এক সঙ্গী।",
      lead: "AIRA AI হলো লাইভ ভয়েস কথোপকথন ও সমর্থিত ফোনের কাজের জন্য তৈরি Android অ্যাসিস্ট্যান্ট। এতে ভয়েস, wake-word, অ্যাপ লঞ্চিং, সিস্টেম কন্ট্রোল ও অনুমতিভিত্তিক স্ক্রিন ইন্টারঅ্যাকশন রয়েছে; স্থায়ী মেমোরি এখনো তৈরি হচ্ছে।",
      p1: "আমাদের দৈনন্দিন অনেক কাজ বিভিন্ন অ্যাপ, নোট ও রিমাইন্ডারে ছড়িয়ে থাকে। এই দূরত্ব কমাতেই AIRA-র জন্ম—এমন একজন বুদ্ধিমান সঙ্গী, যে আপনার প্রয়োজন বোঝে এবং পরের ধাপে যেতে সাহায্য করে।",
      p2: "স্বপ্নটা সহজ: এমন একজন অ্যাসিস্ট্যান্ট, যে সত্যিকার অর্থে কাজে আসে, নিজের সক্ষমতা নিয়ে সৎ থাকে এবং ব্যবহারকারীকে সম্মান করে। ভবিষ্যতের রোডম্যাপে রয়েছে আরও গভীর বোঝাপড়া, সহজ অটোমেশন এবং Android-কে আরও ব্যক্তিগত করে তোলার অভিজ্ঞতা।",
      statement: "উদ্দেশ্য নিয়ে গড়া। সততার সাথে চিহ্নিত।",
      orbit: {
        ask: "জিজ্ঞাসা",
        plan: "পরিকল্পনা",
        remember: "মনে রাখা",
        act: "কাজ"
      },
      pillars: {
        p1t: "AIRA কী",
        p1d: "Android-এর জন্য voice-first অ্যাসিস্ট্যান্ট, যাতে লাইভ Gemini ভয়েস সেশন, ডিভাইসে wake-word শনাক্তকরণ, সমর্থিত সিস্টেম কন্ট্রোল, অ্যাপ লঞ্চিং, স্ক্রিন কন্ট্রোল ও ব্যবহারকারী-রিভিউ করা WhatsApp কাজ রয়েছে। স্থায়ী মেমোরি ও বিস্তৃত এজেন্ট ওয়ার্কফ্লো উন্নয়নাধীন।",
        p2t: "কেন তৈরি",
        p2d: "ইচ্ছা পোষণ করা আর কাজটি শেষ করার মধ্যকার ঝামেলা কমানো—এবং দৈনন্দিন জীবনে সহায়ক AI-কে জটিল নয়, সহজলভ্য করে তোলা।",
        p3t: "ভিশন",
        p3d: "এমন একজন সহায়ক, যে প্রেক্ষাপট বোঝে, সময়ের সাথে আরও কাজে আসে এবং নিজের সক্ষমতা ও সীমাবদ্ধতা নিয়ে স্বচ্ছ থাকে।",
        p4t: "দৈনন্দিন সহায়তা",
        p4d: "কণ্ঠে অনুরোধ করে সমর্থিত অ্যাপ খুলুন, ফোনের কন্ট্রোল বদলান, অ্যালার্ম বা টাইমারের অনুরোধ পাঠান এবং প্রয়োজনীয় অনুমতি দিলে সমর্থিত স্ক্রিন ব্যবহার করুন।"
      }
    },

    app: {
      eyebrow: "AIRA-র ভেতরে",
      title: "সক্ষম সহায়কের জন্য এক শান্ত ইন্টারফেস।",
      lead: "AIRA-র লাইভ ভয়েস, ডিভাইসে wake-word সক্রিয়করণ, সমর্থিত ফোন কন্ট্রোল ও অ্যাপ লঞ্চিং সম্পর্কে জানুন। স্থায়ী মেমোরি এখনো উন্নয়নাধীন।",
      previewNote: "চিত্রণমূলক প্রিভিউ—প্রকৃত অ্যাপ স্ক্রিনশট নয়।",
      previewOf: "{total}-টির মধ্যে প্রিভিউ {n}",
      tabsLabel: "একটি ইন্টারফেস প্রিভিউ বেছে নিন",
      tabs: {
        chat: {
          tab: "ভয়েস",
          title: "ভয়েস-ভিত্তিক ড্যাশবোর্ড",
          desc: "AIRA-র ড্যাশবোর্ডে সহায়ক ফিচারগুলো এক নজরে দেখুন, তারপর কণ্ঠে কথা বলে সমর্থিত কাজের অনুরোধ জানান।"
        },
        voice: {
          tab: "ভয়েস",
          title: "স্বাভাবিকভাবে AIRA-র সঙ্গে কথা বলুন",
          desc: "প্রশ্ন, রিমাইন্ডার ও হাত ছাড়া ফলো-আপের জন্য গোছানো ভয়েস অভিজ্ঞতা।"
        },
        tasks: {
          tab: "Clock",
          title: "অ্যালার্ম ও টাইমারের অনুরোধ",
          desc: "AIRA Android Clock-এ সমর্থিত অ্যালার্ম ও টাইমারের অনুরোধ পাঠাতে পারে। ফলাফল যাচাই করতে Clock খুলুন।"
        },
        memory: {
          tab: "মেমোরি",
          title: "ব্যক্তিগত মেমোরি উন্নয়নাধীন",
          desc: "এটি পরিকল্পিত মেমোরি ফিচারের একটি চিত্রণমূলক প্রিভিউ। বর্তমান বিল্ডে সেশনজুড়ে স্থায়ী ব্যক্তিগত মেমোরি নেই।"
        }
      },
      dlTitle: "Android-এর জন্য AIRA ডাউনলোড করুন",
      dlLead: "ডাউনলোড লিংক যাচাই সম্পন্ন হলে অফিসিয়াল Release APK এখানে পাওয়া যাবে। এই সাইট যাচাই না করা বিল্ড বিতরণ করে না।",
      dlBtn: "APK ডাউনলোড করুন",
      dlPending: "APK লিংকের যাচাই বাকি",
      meta: {
        version: "ভার্সন",
        platform: "প্ল্যাটফর্ম",
        minAndroid: "সর্বনিম্ন Android",
        size: "APK সাইজ",
        releaseDate: "রিলিজের তারিখ",
        platformValue: "Android",
        releaseNotes: "রিলিজ নোট"
      },
      metaNote: "যাচাই করা প্রোডাক্ট তথ্য দেওয়া না হওয়া পর্যন্ত ভার্সন বিবরণ ও রিলিজ নোট প্লেসহোল্ডার হিসেবে থাকবে।"
    },

    phone: {
      ready: "প্রস্তুত",
      greeting: "শুভ সন্ধ্যা",
      greetingSub: "আজ কীভাবে সাহায্য করতে পারি?",
      suggestion1: "সন্ধ্যা সাজাও",
      suggestion2: "নোটের সারাংশ",
      suggestion3: "অ্যালার্ম সেট করুন",
      chatUser: "ভয়েস অ্যাসিস্ট্যান্ট প্রস্তুত",
      chatAi: "মাইক্রোফোনে ট্যাপ করে AIRA-র সঙ্গে কথা বলুন।",
      input: "AIRA-র সঙ্গে কথা বলতে ট্যাপ করুন",
      listening: "শুনছে…",
      voiceLine: "“সকাল ৭:৩০টার জন্য অ্যালার্ম সেট করো।”",
      voiceHint: "কথা বলতে অর্বে ট্যাপ করুন",
      tasksTitle: "Clock",
      task1: "অ্যালার্ম অনুরোধ · সকাল ৭:৩০",
      task2: "টাইমার অনুরোধ · ১৫ মিনিট",
      task3: "যাচাই করতে Clock খুলুন",
      taskDone1: "অনুরোধ পাঠানো",
      taskDone2: "Clock-এ যাচাই করুন",
      taskOpen: "Clock খুলুন",
      memoryTitle: "মেমোরি",
      mem1: "সংক্ষিপ্ত উত্তর পছন্দ",
      mem2: "সপ্তাহান্তের ট্রিপের পরিকল্পনা",
      mem3: "সন্ধ্যার রিমাইন্ডার বেশি কাজে দেয়",
      memNote: "ব্যক্তিগত মেমোরি উন্নয়নাধীন"
    },

    pricing: {
      eyebrow: "বিশেষ লঞ্চ অফার",
      title: "দাম স্পষ্ট। যোগাযোগ সরাসরি।",
      lead: "বর্তমান AIRA AI অফারটি দেখে পেমেন্টের আগে ডেভেলপারের সঙ্গে যোগাযোগ করুন।",
      offer: "লঞ্চ অফার",
      save: "সাশ্রয় ৳৪৫০",
      oneTime: "বর্তমান অফার মূল্য",
      contact: "অফার সম্পর্কে জানতে যোগাযোগ করুন",
      step1Title: "আগে যোগাযোগ করুন",
      step1Text: "WhatsApp, Telegram অথবা ইমেইলের মাধ্যমে ডেভেলপারের সঙ্গে যোগাযোগ করুন। টাকা পাঠানোর আগে অ্যাপের প্রাপ্যতা, চূড়ান্ত মূল্য এবং কেনার নিয়ম নিশ্চিত করুন।",
      step2Title: "নিশ্চিত করা মাধ্যমে টাকা পাঠান",
      step2Text: "ডেভেলপারের সঙ্গে কথা বলার পর তাঁর কাছ থেকে নিশ্চিত করা bKash, Nagad অথবা অন্য পেমেন্ট অ্যাপ ও পদ্ধতি ব্যবহার করুন। যাচাই না করা কোনো নম্বরে টাকা পাঠাবেন না।",
      step3Title: "প্রমাণ পাঠিয়ে অনুমোদনের অপেক্ষা করুন",
      step3Text: "লেনদেনের ID ও পেমেন্টের স্ক্রিনশট ব্যক্তিগতভাবে ডেভেলপারকে পাঠান। পেমেন্ট হাতে-কলমে যাচাই করা হবে। অনুমোদন এবং অফিসিয়াল বিতরণের ছাড়পত্র পাওয়ার পর ওয়েবসাইট থেকে ডাউনলোডের নির্দেশনা দেওয়া হবে।",
      safety: "গুরুত্বপূর্ণ: এই ওয়েবসাইট পেমেন্ট নেয় না; AIRA বিতরণের অনুমোদন নিশ্চিত না হওয়া পর্যন্ত টাকা পাঠাবেন না। এই সাধারণ স্ট্যাটিক ওয়েবসাইট নিজে পেমেন্ট যাচাই বা ব্যক্তিগত ডাউনলোড আনলক করতে পারে না। কখনো পেমেন্ট PIN বা OTP শেয়ার করবেন না। Google-এর বর্তমান Gemini API শর্তে সাধারণ ভোক্তার কাছে বিতরণে সীমাবদ্ধতা থাকতে পারে; বিক্রি বা পেমেন্টের আগে বিষয়টি নিশ্চিত করা জরুরি। শর্ত মেনে বিতরণ, নিরাপদ ডেলিভারি ও রিলিজ যাচাই সম্পন্ন হলেই APK ডাউনলোড চালু করা হবে।",
      providerTerms: "Google Gemini API-এর শর্ত দেখুন"
    },

    roadmap: {
      eyebrow: "ফিচার রোডম্যাপ",
      title: "আজ AIRA যেখানে—আর যেদিকে এটি এগোচ্ছে।",
      lead: "এখন কী উপলব্ধ, কী উন্নয়নাধীন এবং সামনে কী পরিকল্পনা আছে—সবকিছু স্বচ্ছভাবে দেখুন। ইচ্ছাকৃতভাবেই কোনো নির্দিষ্ট সময়সীমা দেওয়া হয়নি; রোডম্যাপের বিষয়গুলো বদলাতে পারে।",
      colNow: "এখন উপলব্ধ",
      colDev: "উন্নয়নাধীন",
      colSoon: "শীঘ্রই আসছে",
      devTitle: "AI মেমোরি ও নিউরাল এজেন্ট আর্কিটেকচার",
      devText: "সেশনজুড়ে স্থায়ী মেমোরি ও সমন্বিত এজেন্ট লেয়ার উন্নয়নাধীন। বর্তমান বিল্ডে যাচাই করা দীর্ঘমেয়াদি মেমোরি প্রোফাইল নেই; রিলিজের সময় ঘোষণা করা হয়নি।",
      devMeta: "অবস্থা: উন্নয়নাধীন",
      soon1Title: "ছবি দেখে বোঝার সক্ষমতা",
      soon1Text: "বর্তমান স্ক্রিন-উপাদান নিয়ন্ত্রণের বাইরে আরও উন্নত ছবি ও ক্যামেরা বোঝার কাজ। বর্তমান বিল্ডে উপলব্ধ নয়।",
      soon2Title: "ভবিষ্যতের AI সক্ষমতা",
      soon2Text: "মাল্টিমোডাল বোঝাপড়া, সক্রিয় সহায়তা, গভীর অটোমেশন ও অন-ডিভাইস বুদ্ধিমত্তা নিয়ে অনুসন্ধানমূলক কাজ।",
      soon2Meta: "অনুসন্ধানমূলক · রিলিজের তারিখ নেই",
      note: "রোডম্যাপের বিষয়গুলো সম্ভাব্য দিকনির্দেশ মাত্র—কোনো প্রতিশ্রুতি বা নির্দিষ্ট সময়ের অঙ্গীকার নয়।"
    },

    updates: {
      eyebrow: "সর্বশেষ আপডেট",
      title: "AIRA-তে নতুন কী।",
      lead: "ওয়েবসাইট, অ্যাপ ও আগামী রিলিজের ঘোষণা এখানে পাওয়া যাবে।",
      u1: {
        tag: "ওয়েবসাইট · লাইভ",
        meta: "প্রাথমিক রিলিজ",
        title: "AIRA AI-র অফিসিয়াল ওয়েবসাইট চালু",
        text: "AIRA-র সক্ষমতা দেখুন, প্রতিটি ফিচারের বর্তমান অবস্থা জানুন, নিউরাল কোর ঘুরে দেখুন এবং এক দ্বিভাষিক ঠিকানা থেকে টিমের সাথে যোগাযোগ করুন—ইংরেজি ও বাংলায়।"
      },
      u2: {
        tag: "অ্যাপ · রিলিজ নোট অপেক্ষমাণ",
        meta: "প্লেসহোল্ডার",
        title: "Android-এর জন্য AIRA—রিলিজের বিবরণ",
        text: "অ্যাপের ভার্সন তথ্য, যাচাই করা APK ডাউনলোড লিংক ও অফিসিয়াল রিলিজ নোট পাওয়া ও যাচাই হওয়ার পর এখানে প্রকাশ করা হবে।"
      }
    },

    developer: {
      eyebrow: "ডেভেলপার তথ্য",
      title: "একজন স্বাধীন নির্মাতার নিষ্ঠায় গড়া।",
      text: "AIRA AI একটি স্বাধীন প্রোডাক্ট। অফিসিয়াল তথ্য দেওয়া না হওয়া পর্যন্ত ডেভেলপারের প্রোফাইল বিবরণ প্লেসহোল্ডার হিসেবে থাকবে।",
      labels: {
        name: "ডেভেলপার",
        role: "ভূমিকা",
        bio: "ডেভেলপার সম্পর্কে"
      },
      cta: "ডেভেলপারের সাথে যোগাযোগ"
    },

    contact: {
      eyebrow: "যোগাযোগ ও সোশ্যাল",
      title: "চলুন AIRA নিয়ে কথা বলি।",
      lead: "প্রশ্ন, আইডিয়া, বাগ রিপোর্ট বা সহযোগিতার প্রস্তাব—আপনার পছন্দের মাধ্যমে যোগাযোগ করুন। WhatsApp, Telegram ও ইমেইলের মাধ্যমে যোগাযোগ করা যাবে। সোশ্যাল প্রোফাইলের অফিসিয়াল লিংক নিশ্চিত হলে যোগ করা হবে।",
      whatsapp: {
        label: "WhatsApp",
        desc: "AIRA নিয়ে কথা বলুন, সমস্যা জানান বা প্রশ্ন করুন।",
        action: "WhatsApp-এ মেসেজ করুন",
        message: "হ্যালো AIRA AI টিম! আমি AIRA AI সম্পর্কে আরও জানতে চাই।"
      },
      telegram: {
        label: "টেলিগ্রাম",
        desc: "আপডেট ফলো করুন বা সরাসরি যোগাযোগ করুন।",
        action: "টেলিগ্রাম খুলুন"
      },
      email: {
        label: "ইমেইল",
        desc: "বিস্তারিত ফিডব্যাক, ব্যবসায়িক বা প্রেস সংক্রান্ত যোগাযোগের জন্য।",
        action: "ইমেইল পাঠান"
      },
      socialTitle: "AIRA-কে ফলো করুন",
      socialNote: "অফিসিয়াল লিংক যোগ না হওয়া পর্যন্ত সোশ্যাল প্রোফাইলগুলো প্লেসহোল্ডার।",
      social: {
        x: "X (টুইটার)",
        instagram: "ইনস্টাগ্রাম",
        youtube: "ইউটিউব",
        linkedin: "লিংকডইন",
        github: "গিটহাব"
      },
      feedback: {
        title: "ফিডব্যাক দিন",
        lead: "আপনার মতামত, কী নেই বা কী আরও ভালো হতে পারে তা জানান। এই ফর্মটি আপনার নিজের মেইল অ্যাপে একটি ইমেইল তৈরি করে—এই ওয়েবসাইটে কিছুই সংরক্ষণ করা হয় না।",
        name: "আপনার নাম",
        namePh: "যেমন: আয়েশা রহমান",
        email: "ইমেইল ঠিকানা",
        emailPh: "you@example.com",
        topic: "বিষয়",
        topicPh: "একটি বিষয় বেছে নিন",
        topicGeneral: "সাধারণ প্রশ্ন",
        topicFeature: "ফিচারের প্রস্তাব",
        topicBug: "বাগ রিপোর্ট",
        topicFeedback: "ওয়েবসাইট ফিডব্যাক",
        message: "বার্তা",
        messagePh: "আপনার মতামত লিখুন…",
        submit: "ফিডব্যাক ইমেইল তৈরি করুন",
        note: "এগিয়ে গেলে আপনার মেইল অ্যাপে বার্তাটি পাঠানোর জন্য প্রস্তুত হয়ে খুলবে। পাঠাবেন কি না তা আপনার সিদ্ধান্ত।",
        errName: "অনুগ্রহ করে আপনার নাম লিখুন।",
        errEmail: "অনুগ্রহ করে সঠিক ইমেইল ঠিকানা লিখুন।",
        errTopic: "অনুগ্রহ করে একটি বিষয় নির্বাচন করুন।",
        errMessage: "অনুগ্রহ করে অন্তত ১০টি অক্ষর লিখুন।",
        errMessageLong: "অনুগ্রহ করে বার্তা ১,০০০ অক্ষরের মধ্যে রাখুন।",
        opening: "আপনার মেইল অ্যাপ খোলা হচ্ছে…",
        mailSubject: "AIRA AI ফিডব্যাক — {topic}",
        mailName: "নাম",
        mailEmail: "ইমেইল",
        mailTopic: "বিষয়",
        mailMessage: "বার্তা"
      }
    },

    faq: {
      eyebrow: "সচরচর জিজ্ঞাসা",
      title: "প্রশ্নগুলো, সহজ ভাষায় উত্তর।",
      lead: "AIRA AI-এর বর্তমান সক্ষমতা, সীমাবদ্ধতা ও রিলিজ সম্পর্কে প্রয়োজনীয় তথ্য।",
      ctaTitle: "আরও কিছু জানতে চান?",
      ctaText: "যোগাযোগের মাধ্যমগুলোতে পৌঁছান বা সরাসরি ফিডব্যাক পাঠান।",
      ctaBtn: "যোগাযোগ করুন",
      items: [
        {
          q: "AIRA AI কী?",
          a: "AIRA AI হলো Android-এর জন্য তৈরি একটি voice-first অ্যাসিস্ট্যান্ট। ব্যবহারকারী কণ্ঠে কথা বলেন; অ্যাপে টেক্সট চ্যাট নেই। বর্তমান সোর্সে লাইভ ভয়েস, অফলাইন wake-word, সমর্থিত ফোন কন্ট্রোল, অ্যাপ লঞ্চিং, Accessibility-সহ স্ক্রিন কন্ট্রোল এবং ব্যবহারকারী-রিভিউ করা WhatsApp কাজ রয়েছে। স্থায়ী মেমোরি ও বিস্তৃত এজেন্ট সিস্টেম উন্নয়নাধীন।"
        },
        {
          q: "AIRA AI কী কী করতে পারে?",
          a: "AIRA কণ্ঠে করা প্রশ্নের উত্তর দিতে, চালু থাকলে ডিভাইসের wake-word শনাক্তকরণে সক্রিয় হতে, সমর্থিত ফোন কন্ট্রোল চালাতে, অ্যাপ ও URL খুলতে, Android Clock-এ অ্যালার্ম/টাইমারের অনুরোধ পাঠাতে, Accessibility চালু থাকলে সমর্থিত স্ক্রিন পড়তে ও ব্যবহার করতে এবং WhatsApp-এ খসড়া তৈরি করতে পারে। Clock-এ ফলাফল যাচাই ও মেসেজ পাঠানোর কাজ আপনাকেই করতে হবে। স্থায়ী মেমোরি ও নিউরাল এজেন্ট আর্কিটেকচার এখনো উন্নয়নাধীন।"
        },
        {
          q: "AIRA AI কি Android-এ পাওয়া যায়?",
          a: "হ্যাঁ—AIRA AI Android-এর জন্য তৈরি। এই ওয়েবসাইটটি অফিসিয়াল Release APK রাখার জন্য প্রস্তুত, তবে যাচাই করা ডাউনলোড লিংক এখনো যোগ করা হয়নি। এখানে লিংক প্রকাশ না হওয়া পর্যন্ত এই সাইট থেকে কোনো APK বিতরণ করা হচ্ছে না।"
        },
        {
          q: "AIRA AI কি ফ্রি?",
          a: "AIRA AI-এর বর্তমান লঞ্চ অফার মূল্য ৳১,০০০ (রেফারেন্স মূল্য ৳১,৪৫০)। প্রাপ্যতা ও পেমেন্টের নির্দেশনা নিশ্চিত করতে WhatsApp-এ ডেভেলপারের সঙ্গে যোগাযোগ করুন। এই ওয়েবসাইট পেমেন্ট নেয় না বা স্বয়ংক্রিয়ভাবে APK পাঠায় না।"
        },
        {
          q: "AIRA AI কীভাবে ডাউনলোড করব?",
          a: "যাচাই করা Release APK লিংক প্রকাশ হলে App সেকশনের “Download APK” বাটন ব্যবহার করুন। শুধু এই ওয়েবসাইটের অফিসিয়াল লিংক থেকে ইনস্টল করুন এবং অজানা সূত্রের পরিবর্তিত বা রিপ্যাকেজড APK এড়িয়ে চলুন।"
        },
        {
          q: "AIRA AI ব্যবহারকারীর প্রাইভেসি কীভাবে সুরক্ষিত রাখে?",
          a: "বর্তমান Android সোর্স পর্যালোচনা করে প্রাইভেসি পলিসিতে ঘোষিত পারমিশন ও জানা ডেটা প্রবাহ লেখা হয়েছে। এটি সোর্স কোডের বিবরণ, সম্পূর্ণ ডিভাইস অডিট নয়। মাইক্রোফোনের অডিও এবং অনুরোধ করলে স্ক্রিনের তথ্য Google Gemini-তে পাঠানো হতে পারে। API প্রকল্প Unpaid না Paid—তার ওপর Google-এর ডেটা ব্যবহারের নিয়ম নির্ভর করে; ব্যবহারের আগে প্রাইভেসি পলিসি ও Google-এর শর্ত পড়ুন।"
        },
        {
          q: "ডেভেলপারের সাথে কীভাবে যোগাযোগ করব?",
          a: "Contact সেকশনের WhatsApp, Telegram বা ইমেইল বাটন ব্যবহার করুন, অথবা ফর্মের মাধ্যমে ফিডব্যাক পাঠান। WhatsApp, Telegram ও ইমেইলের মাধ্যমে যোগাযোগ করতে পারবেন।"
        }
      ]
    },

    footer: {
      tagline: "Android-এর জন্য এক পারসোনাল AI সঙ্গী—ভাবতে, পরিকল্পনা করতে ও কাজ শেষ করতে পাশে থাকার জন্য।",
      explore: "ঘুরে দেখুন",
      more: "আরও",
      connect: "যোগাযোগ",
      legalTitle: "আইনি তথ্য",
      rights: "© {year} AIRA AI. সর্বস্বত্ব সংরক্ষিত।",
      built: "Android-এর জন্য নির্মিত · English & বাংলা",
      legal: "Android হলো Google LLC-র ট্রেডমার্ক। WhatsApp হলো Meta Platforms, Inc.-র ট্রেডমার্ক। AIRA AI একটি স্বাধীন প্রোডাক্ট।",
      statusNote: "ফিচারের অবস্থা সততার সাথে উল্লেখ করা হয়েছে। যাচাই করা তথ্য না আসা পর্যন্ত প্লেসহোল্ডারগুলো চিহ্নিত।"
    },

    dialog: {
      close: "বন্ধ করুন",
      contact: "যোগাযোগে যান",
      copy: "বার্তা কপি করুন",
      copied: "ক্লিপবোর্ডে কপি হয়েছে",
      copyFailed: "স্বয়ংক্রিয়ভাবে কপি করা যায়নি। অনুগ্রহ করে লেখাটি নির্বাচন করে কপি করুন।",
      placeholderTitle: "এই লিংকটি এখনো প্রস্তুত নয়",
      placeholderGeneric: "এই আইটেমটি এখনো প্লেসহোল্ডার হিসেবে রয়েছে। অফিসিয়াল তথ্য শীঘ্রই এখানে যোগ করা হবে।",
      wa: "অফিসিয়াল WhatsApp নম্বর এখনো যোগ করা হয়নি। এটি সেট করা হলে এই বাটনটি প্রস্তুত বার্তাসহ wa.me খুলবে।",
      tg: "অফিসিয়াল টেলিগ্রাম প্রোফাইল বা চ্যানেল এখনো যোগ করা হয়নি। সেট করা হলে এই বাটনটি সঠিক টেলিগ্রাম প্রোফাইল খুলবে।",
      email: "অফিসিয়াল ইমেইল ঠিকানা এখনো যোগ করা হয়নি। সেট করা হলে এই বাটনটি নতুন বার্তাসহ আপনার মেইল অ্যাপ খুলবে।",
      social: "এই সোশ্যাল প্রোফাইলটি এখনো যোগ করা হয়নি। অফিসিয়াল AIRA AI লিংক প্রস্তুত হলে এখানে দেখা যাবে।",
      download: "যাচাই করা Release APK-এর লিংক এখনো যোগ করা হয়নি। রিলিজ বিল্ড যাচাই সম্পন্ন হলে এখানে ডাউনলোড পাওয়া যাবে। এই সাইট থেকে যাচাই না করা কোনো APK বিতরণ করা হয় না।",
      feedbackTitle: "আপনার ফিডব্যাক প্রস্তুত",
      feedbackBody: "অফিসিয়াল ইমেইল ঠিকানা এখনো সেট করা হয়নি, তাই আপনার মেইল অ্যাপ স্বয়ংক্রিয়ভাবে খোলা যায়নি। নিচের বার্তাটি কপি করে সংরক্ষণ করুন এবং যোগাযোগের মাধ্যম পাওয়া গেলে পাঠিয়ে দিন।",
      feedbackCopy: "ফিডব্যাক কপি করুন",
      feedbackCopied: "ফিডব্যাক ক্লিপবোর্ডে কপি হয়েছে"
    },

    legal: {
      effective: "সর্বশেষ হালনাগাদ: {date}",
      toc: "এই পৃষ্ঠায়",
      disclaimerTitle: "প্রকাশের আগে",
      privacyDisclaimer: "এই নীতিমালা বর্তমান ওয়েবসাইটের জন্য সদিচ্ছাপ্রণোদিত একটি স্বচ্ছ বিবরণ, আইনি পরামর্শ নয়। প্রকাশের আগে আইনজীবীর সাহায্যে রিভিউ করিয়ে নিন।",
      termsDisclaimer: "এই শর্তাবলি বর্তমান ওয়েবসাইটের জন্য একটি সাধারণ টেমপ্লেট, আইনি পরামর্শ নয়। প্রকাশের আগে আইনজীবীর সাহায্যে রিভিউ করিয়ে নিন।"
    },

    privacy: {
      metaTitle: "প্রাইভেসি পলিসি — AIRA AI",
      metaDesc: "AIRA AI ওয়েবসাইট ও বর্তমান Android অ্যাপের সোর্স কীভাবে তথ্য, পারমিশন, মাইক্রোফোন অডিও, স্ক্রিনের তথ্য এবং Google Gemini API প্রসেসিং সামলায়।",
      title: "প্রাইভেসি পলিসি",
      intro: "এই নীতিমালা ব্যাখ্যা করে AIRA AI ওয়েবসাইট কীভাবে তথ্য সামলায়। এটি শুধু বর্তমানে যা সত্য তা-ই বর্ণনা করে এবং কী নথিভুক্ত করা বাকি আছে তা স্পষ্টভাবে চিহ্নিত করে।",
      s1t: "১. পরিধি",
      s1p: "এই নীতিমালা AIRA AI ওয়েবসাইট এবং বর্তমান Android অ্যাপের সোর্স (ভার্সন ১.১.০)-এর জন্য প্রযোজ্য। অ্যাপ সম্পর্কে নিচের তথ্য সোর্স কোড পর্যালোচনার ভিত্তিতে লেখা; ব্যাপকভাবে বিতরণের আগে চূড়ান্ত APK ও বাস্তব ডিভাইসে আচরণের সঙ্গে মিলিয়ে নিতে হবে।",
      s2t: "২. এই ওয়েবসাইট যে তথ্য সামলায়",
      s2p: "এটি একটি স্ট্যাটিক ওয়েবসাইট। এখানে অ্যাকাউন্টের প্রয়োজন নেই এবং কোনো অ্যানালিটিক্স, বিজ্ঞাপন নেটওয়ার্ক বা ট্র্যাকিং কুকি ব্যবহার করা হয় না।",
      s2l1: "ভাষা ও মোশন পছন্দ আপনার ব্রাউজারের লোকাল স্টোরেজে সংরক্ষিত থাকে, যাতে সাইটটি আপনার পছন্দ মনে রাখে। এগুলো আমাদের কাছে পাঠানো হয় না।",
      s2l2: "সাইটটি কোনো তৃতীয় পক্ষের হোস্টিং প্রদানকারীর মাধ্যমে পরিচালিত হলে, তারা নিরাপত্তা ও নির্ভরযোগ্যতার জন্য সাধারণ টেকনিক্যাল লগ (যেমন IP ঠিকানা, ব্রাউজারের ধরন ও অনুরোধের সময়) নিজস্ব নীতি অনুযায়ী প্রক্রিয়া করতে পারে।",
      s3t: "৩. ফিডব্যাক ফর্ম",
      s3p: "ফিডব্যাক ফর্ম কোনো AIRA AI সার্ভারে ডেটা পাঠায় না। আপনি সাবমিট করলে আপনার ডিভাইস নিজের মেইল অ্যাপে একটি ইমেইল তৈরি করে; আপনি পাঠানোর সিদ্ধান্ত না নেওয়া পর্যন্ত কিছুই পাঠানো হয় না। অফিসিয়াল ইমেইল ঠিকানা সেট না থাকলে সাইটটি প্রস্তুত বার্তাটি কপি করার সুযোগ দেয়।",
      s4t: "৪. যোগাযোগের লিংক ও সোশ্যাল প্ল্যাটফর্ম",
      s4p: "WhatsApp, Telegram, ইমেইল ও সোশ্যাল মিডিয়া বাটন তৃতীয় পক্ষের সেবা খোলে। সেখানে আপনার কার্যক্রমের জন্য সেই সেবার নিজস্ব প্রাইভেসি পলিসি ও শর্ত প্রযোজ্য। অফিসিয়াল AIRA AI চ্যানেলে আপনি যা পাঠাবেন, তা আপনার ব্যবহৃত প্ল্যাটফর্মের নীতি ও ডেভেলপারের সাড়া দেওয়ার প্রক্রিয়া অনুযায়ী সামলানো হবে।",
      s5t: "৫. AIRA Android অ্যাপের প্রাইভেসি",
      s5p: "বর্তমান Android সোর্সে নিচের পারমিশন ও ডেটা ব্যবহারের পদ্ধতি দেখা গেছে। এই বিবরণ সোর্স কোড পর্যালোচনার ভিত্তিতে; বাস্তব ফোনে সম্পূর্ণ প্রাইভেসি অডিট এখনো নয়।",
      s5ph: "অ্যাপটি মাইক্রোফোন, ইন্টারনেট, নোটিফিকেশন, foreground service, wake lock, contacts ও phone-call পারমিশন চায়। ফোন কন্ট্রোল ফিচারের জন্য Android Accessibility সেটিংসে ব্যবহারকারীকে নিজে থেকে অনুমতি চালু করতে হয়। প্রতিটি পারমিশন বুঝে দিন এবং শুধু প্রয়োজনীয় ফিচার চালু রাখুন। সোর্স পরিবর্তিত হতে পারে; চূড়ান্ত Release APK-এর সঙ্গে এই নোট আবার যাচাই করতে হবে।",
      s5l1: "সোর্সে ঘোষিত পারমিশন: INTERNET, RECORD_AUDIO, MODIFY_AUDIO_SETTINGS, WAKE_LOCK, POST_NOTIFICATIONS, FOREGROUND_SERVICE, FOREGROUND_SERVICE_MICROPHONE, READ_CONTACTS ও CALL_PHONE। Accessibility অনুমতি Android Settings-এ ব্যবহারকারীকে আলাদাভাবে চালু করতে হয়।",
      s5l2: "মাইক্রোফোন ও AI: Vosk wake-word ইঞ্জিন ডিভাইসেই জাগানোর শব্দ শনাক্ত করে। লাইভ ভয়েস সেশন শুরু হলে ব্যবহারকারীর দেওয়া API key ব্যবহার করে মাইক্রোফোনের অডিও WebSocket-এর মাধ্যমে Google Gemini Live API-তে পাঠানো হয়। API key Android-এর encrypted preferences-এ এবং নাম, ভাষা, ভয়েস, wake-word পছন্দ ও থিমের মতো সেটিংস অ্যাপের ব্যক্তিগত preferences-এ থাকে।",
      s5l3: "স্ক্রিন ও Contacts: Accessibility চালু থাকা অবস্থায় ব্যবহারকারী স্ক্রিন পরীক্ষা করতে বললে অ্যাপটি সক্রিয় উইন্ডোর দৃশ্যমান লেখা ও লেবেল পড়ে। সংবেদনশীল ফিল্ড আড়াল করা হয় এবং পরিচিত আর্থিক বা credential অ্যাপ ব্লক করা হয়। স্ক্রিনের তথ্য Gemini-তে tool context হিসেবে পাঠানো হয়। কল নিশ্চিত করার পর নির্দিষ্ট সংরক্ষিত নাম খুঁজতে Contacts ডেটা ডিভাইসেই পড়া হয়। CALL_PHONE আগে থেকে অনুমোদিত না থাকলে ডায়ালার খোলে এবং ব্যবহারকারীকে নিজে Call চাপতে হয়।",
      s5l4: "Google-এর ডেটা নীতি: Google Gemini API-এর Unpaid ও Paid পরিষেবাকে আলাদা করে। Unpaid পরিষেবায় পাঠানো কনটেন্ট ও তৈরি হওয়া উত্তর Google-এর পণ্য উন্নত করতে ব্যবহার হতে পারে এবং মানব পর্যালোচক API ইনপুট/আউটপুট পড়তে বা প্রক্রিয়া করতে পারেন। Paid পরিষেবায় prompt ও উত্তর পণ্য উন্নত করতে ব্যবহার করা হয় না, তবে নিরাপত্তা ও আইনি প্রয়োজনে সীমিত সময়ের জন্য লগ হতে পারে। Unpaid পরিষেবা ব্যবহার করলে সংবেদনশীল, গোপনীয় বা ব্যক্তিগত তথ্য পাঠাবেন না।",
      s5l5: "Google-এর বর্তমান Gemini API শর্ত অনুযায়ী ব্যবহারকারীর বয়স কমপক্ষে ১৮ বছর হতে হবে এবং API-টি ভোক্তা ব্যবহারের জন্য নয়, পেশাগত বা ব্যবসায়িক ব্যবহারের জন্য নির্ধারিত। AIRA-এর পরিকল্পিত প্রকাশ ও বিক্রির পদ্ধতি এই শর্তের সঙ্গে সামঞ্জস্যপূর্ণ কি না, প্রকাশের আগে যাচাই করা জরুরি।",
      googleTerms: "Gemini API-এর অতিরিক্ত শর্ত",
      googlePrivacy: "Google Privacy Policy",
      providerDocs: "তৃতীয় পক্ষের সেবার নথি:",
      s6t: "৬. আপনার পছন্দ",
      s6p: "ব্রাউজারে এই সাইটের ডেটা মুছে দিয়ে যেকোনো সময় সংরক্ষিত ভাষা ও মোশন পছন্দ মুছে ফেলতে পারেন। তৃতীয় পক্ষের যোগাযোগ লিংক বা ইমেইলভিত্তিক ফিডব্যাক ফর্ম ব্যবহার না করার স্বাধীনতাও আপনার আছে।",
      s7t: "৭. এই নীতিমালার পরিবর্তন",
      s7p: "এই নীতিমালা পরিবর্তিত হলে নতুন কার্যকর তারিখসহ হালনাগাদ সংস্করণ এই পৃষ্ঠায় প্রকাশ করা হবে। গুরুত্বপূর্ণ পরিবর্তন কার্যকর হওয়ার আগে রিভিউ করা উচিত।",
      s8t: "৮. যোগাযোগ",
      s8p: "প্রাইভেসি সংক্রান্ত প্রশ্নের জন্য হোমপেজে দেওয়া WhatsApp, Telegram বা ইমেইল যোগাযোগের মাধ্যম ব্যবহার করুন।"
    },

    terms: {
      metaTitle: "শর্তাবলি — AIRA AI",
      metaDesc: "AIRA AI-র তথ্যমূলক ওয়েবসাইটে প্রযোজ্য শর্তাবলি—ফিচারের প্রাপ্যতা, প্লেসহোল্ডার, তৃতীয় পক্ষের লিংক ও দায়িত্বশীল ব্যবহার সম্পর্কে।",
      title: "শর্তাবলি",
      intro: "AIRA AI ওয়েবসাইটে প্রবেশ বা ব্যবহার করলে আপনি এই শর্তাবলিতে সম্মত হচ্ছেন। সম্মত না হলে অনুগ্রহ করে সাইটটি ব্যবহার করবেন না।",
      s1t: "১. তথ্যমূলক উদ্দেশ্য",
      s1p: "এই ওয়েবসাইট Android-এর জন্য একটি পারসোনাল AI অ্যাসিস্ট্যান্ট AIRA AI সম্পর্কে তথ্য দেয়। বিষয়বস্তু সাধারণ তথ্যের জন্য এবং নোটিশ ছাড়াই হালনাগাদ, সংশোধন বা পরিবর্তন করা হতে পারে।",
      s2t: "২. ফিচারের প্রাপ্যতা ও প্লেসহোল্ডার",
      s2p: "ফিচারের অবস্থা (উপলব্ধ, উন্নয়নাধীন, শীঘ্রই আসছে) বর্তমান পরিকল্পনা বোঝায়; নির্দিষ্ট তারিখে বা আদৌ কোনো ফিচার প্রকাশ পাবে—তা এর নিশ্চয়তা নয়। ভার্সনের বিবরণ, রিলিজ নোট, ডাউনলোড লিংক, স্ক্রিনশট, সোশ্যাল লিংক, ডেভেলপার তথ্য এবং অপেক্ষমাণ হিসেবে চিহ্নিত বিষয়গুলো চূড়ান্ত প্রস্তাব বা অঙ্গীকার নয়।",
      s3t: "৩. মূল্য ও পেমেন্ট",
      s3p: "ওয়েবসাইটে বর্তমান অফার মূল্য ৳১,০০০ (রেফারেন্স মূল্য ৳১,৪৫০)। এই সাইট পেমেন্ট নেয় না বা বিলিং তথ্য সংগ্রহ করে না। ক্রেতাকে প্রাপ্যতা ও যাচাইকৃত পেমেন্টের নির্দেশনা নিশ্চিত করতে ডেভেলপারের সঙ্গে যোগাযোগ করতে হবে। কখনো পেমেন্ট PIN বা OTP শেয়ার করবেন না।",
      googleTerms: "Google Gemini API-এর অতিরিক্ত শর্ত",
      s4t: "৪. ডাউনলোড ও তৃতীয় পক্ষের সেবা",
      s4p: "অফিসিয়াল APK লিংক দেওয়া হলে ডাউনলোডের ক্ষেত্রে অতিরিক্ত শর্ত বা প্ল্যাটফর্মের নিয়ম প্রযোজ্য হতে পারে। WhatsApp, Telegram, ইমেইল, সোশ্যাল নেটওয়ার্ক ও অন্যান্য তৃতীয় পক্ষের সেবা তাদের নিজস্ব শর্ত ও প্রাইভেসি পলিসি দ্বারা পরিচালিত। AIRA-তে Google Gemini API ব্যবহার হলে ব্যবহারকারীকে Google-এর Gemini API-এর অতিরিক্ত শর্ত মানতে হবে। বর্তমান শর্তে ব্যবহারকারীর বয়স কমপক্ষে ১৮ বছর এবং API ব্যবহার পেশাগত বা ব্যবসায়িক কাজে সীমাবদ্ধ; ভোক্তা ব্যবহারের জন্য নয়। Gemini ফিচার ব্যবহারের আগে বর্তমান শর্ত যাচাই করুন।",
      s5t: "৫. AI আউটপুট ও দায়িত্বশীল ব্যবহার",
      s5p: "AI অ্যাসিস্ট্যান্ট ভুল করতে পারে অথবা অসম্পূর্ণ বা ভুল তথ্য দিতে পারে। বিশেষ করে চিকিৎসা, আইনি, আর্থিক বা নিরাপত্তা সংক্রান্ত বিষয়ে AI আউটপুটের ওপর নির্ভর করার আগে গুরুত্বপূর্ণ তথ্য যাচাই করুন। AIRA AI কীভাবে ব্যবহার করবেন এবং কী কনটেন্ট জমা দেবেন—তার দায়িত্ব আপনার।",
      s6t: "৬. গ্রহণযোগ্য ব্যবহার",
      s6p: "আপনি এই ওয়েবসাইটটি আইনসম্মত ও সম্মানজনকভাবে ব্যবহার করতে সম্মত হচ্ছেন। বিশেষ করে:",
      s6l1: "বেআইনি উদ্দেশ্যে বা অন্যের ক্ষতি করে এই ওয়েবসাইট ব্যবহার করবেন না।",
      s6l2: "সাইট বা এর অবকাঠামোতে ব্যাঘাত ঘটানো, অতিরিক্ত চাপ দেওয়া বা অনুমতিহীন প্রবেশের চেষ্টা করবেন না।",
      s6l3: "AIRA AI-র সাথে নিজের সম্পর্ক ভুলভাবে উপস্থাপন করবেন না এবং পরিবর্তিত APK অফিসিয়াল রিলিজ হিসেবে পুনর্বিতরণ করবেন না।",
      s7t: "৭. মেধাস্বত্ব",
      s7p: "AIRA AI-র নাম, লোগো, ভিজ্যুয়াল ডিজাইন, লেখা ও ওয়েবসাইট কোড AIRA AI প্রকল্পের অংশ এবং প্রযোজ্য আইনে সুরক্ষিত—তৃতীয় পক্ষের ট্রেডমার্ক ও ওপেন-সোর্স উপকরণ ব্যতীত। ফন্ট SIL Open Font License-এর অধীনে ব্যবহৃত হয়েছে। অনুমতি ছাড়া সাইটের কনটেন্ট নিজের নামে কপি বা পুনর্বিতরণ করা যাবে না।",
      s8t: "৮. দাবিত্যাগ ও দায়ের সীমা",
      s8p: "প্রযোজ্য আইনের সীমার মধ্যে ওয়েবসাইটটি “যেমন আছে” ও “যেমন উপলব্ধ” ভিত্তিতে প্রদান করা হয়, কোনো ধরনের ওয়ারেন্টি ছাড়াই। ওয়েবসাইট বা তৃতীয় পক্ষের লিংক ব্যবহার থেকে বা ব্যবহারে অক্ষমতা থেকে উদ্ভূত পরোক্ষ বা আনুষঙ্গিক ক্ষতির জন্য AIRA AI ও এর ডেভেলপার দায়ী নন।",
      s9t: "৯. এই শর্তাবলির পরিবর্তন",
      s9p: "ওয়েবসাইট ও প্রোডাক্টের অগ্রগতির সাথে আমরা এই শর্তাবলি হালনাগাদ করতে পারি। পরিবর্তন প্রকাশের পর সাইট ব্যবহার চালিয়ে গেলে আপনি সংশোধিত শর্তাবলি মেনে নিচ্ছেন বলে ধরা হবে।",
      s10t: "১০. যোগাযোগ",
      s10p: "এই শর্তাবলি সম্পর্কে প্রশ্ন হোমপেজে দেওয়া WhatsApp, Telegram বা ইমেইল যোগাযোগের মাধ্যমে পাঠাতে পারেন।",
      trademark: "Android হলো Google LLC-র ট্রেডমার্ক। WhatsApp হলো Meta Platforms, Inc.-র ট্রেডমার্ক। AIRA AI একটি স্বাধীন প্রোডাক্ট এবং এই কোম্পানিগুলোর সাথে সম্পর্কিত বা তাদের দ্বারা অনুমোদিত নয়।"
    },

    notFound: {
      metaTitle: "পৃষ্ঠা খুঁজে পাওয়া যায়নি — AIRA AI",
      title: "নেটওয়ার্কে হারিয়ে গেছেন।",
      text: "আপনি যে পৃষ্ঠাটি খুঁজছেন তা নেই বা সরিয়ে ফেলা হয়েছে। চলুন, AIRA-তে ফিরে যাই।",
      cta: "হোমপেজে ফিরে যান"
    }
  };

  window.AIRA_I18N = { en: en, bn: bn };
})();
