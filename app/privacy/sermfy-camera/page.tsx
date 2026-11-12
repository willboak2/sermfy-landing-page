import type { Metadata } from "next"
import { LegalPage, type LegalSection, type LegalBlock } from "@/components/marketing/legal-page"

export const metadata: Metadata = {
  title: "Sermfy Camera Privacy Policy",
  description:
    "What the Sermfy Camera phone app does with the camera picture and the phone's details: it sends them only to the computer you pair it with.",
}

const intro: LegalBlock[] = [
  {
    type: "paragraph",
    text: "Sermfy Camera is a phone app that turns an Android phone into a wireless camera for Sermfy Stream, the live production software. This policy explains what the app uses and where it goes. Sermfy's general Privacy Policy at www.sermfy.com/privacy applies to everything else Sermfy offers.",
  },
  {
    type: "paragraph",
    text: "In short: the camera picture and a few details about the phone go only to the computer you pair the phone with, on your own network, encrypted. Nothing is sent to Sermfy's servers or to anyone else.",
  },
]

const sections: LegalSection[] = [
  {
    heading: "What the app uses",
    blocks: [
      {
        type: "list",
        items: [
          "The camera: the picture you point it at, sent live to Sermfy Stream. The app does not record or keep the picture on the phone.",
          "The camera's name you choose (for example Pulpit Camera), so Sermfy Stream can show it.",
          "The phone's model and Android version, and its battery level, temperature and Wi-Fi strength, so the operator can see the camera is healthy and the app can warn you in time.",
          "A pairing code and a secret made when you pair, so the phone and the computer recognise each other. The secret stays in the app's private storage.",
        ],
      },
      {
        type: "paragraph",
        text: "The app does not use the microphone, your location, your contacts, your photos or any account. It has no advertising and no analytics.",
      },
    ],
  },
  {
    heading: "Where it goes",
    blocks: [
      {
        type: "paragraph",
        text: "Only to the computer running Sermfy Stream that you paired the phone with, over your Wi-Fi or a USB cable. The picture is encrypted on its way, with a key made for that connection. Sermfy does not receive the picture or the phone's details, and they are not shared with or sold to anyone.",
      },
      {
        type: "paragraph",
        text: "What Sermfy Stream then does with the picture (for example showing it in a live stream or a recording) is up to the church or organisation using it.",
      },
      {
        type: "paragraph",
        text: "The QR code scanner is provided by Google Play services on the phone. It reads the pairing code and nothing else.",
      },
    ],
  },
  {
    heading: "Keeping and deleting",
    blocks: [
      {
        type: "paragraph",
        text: "The app keeps only its settings and the pairing on the phone. The More button (three dots), then Forget this pairing, removes the pairing. Uninstalling the app removes everything it kept.",
      },
    ],
  },
  {
    heading: "Children",
    blocks: [
      {
        type: "paragraph",
        text: "Sermfy Camera is made for church and ministry media teams. It is not designed for children.",
      },
    ],
  },
  {
    heading: "Changes and contact",
    blocks: [
      {
        type: "paragraph",
        text: "If this policy changes, the new version is posted on this page. Questions: support@mail.sermfy.com.",
      },
      { type: "subheading", text: "Sermfy" },
      {
        type: "list",
        items: ["Support: support@mail.sermfy.com", "Address: Takoradi, West Fijai"],
      },
    ],
  },
]

export default function SermfyCameraPrivacyPage() {
  return (
    <LegalPage
      bannerTitle="Sermfy Camera Privacy"
      documentTitle="Sermfy Camera Privacy Policy"
      intro={intro}
      sections={sections}
    />
  )
}
