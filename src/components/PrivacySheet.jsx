import React from 'react';
import Sheet from './Sheet';
import { APP_INFO } from '../utils/appInfo';

const SECTIONS = [
  {
    title: 'Information stored on your device',
    body: 'Your files, open tabs, and settings are saved locally on this device using browser storage (IndexedDB). Nothing is uploaded to a server by the app.',
  },
  {
    title: 'Information we do not collect',
    body: 'The app does not require an account. We do not collect your name, email, location, contacts, or any code you write. We do not sell or share data.',
  },
  {
    title: 'When data leaves your device',
    body: 'Only when you choose to. Exporting a ZIP or downloading a file saves it to your device. A share link contains your code inside the link itself, so anyone with that link can read it. Importing from a URL fetches the address you enter.',
  },
  {
    title: 'Live preview',
    body: 'Code you run in the preview executes in a sandboxed frame. Console messages are passed only to the app for display and are not stored or transmitted.',
  },
  {
    title: 'Permissions',
    body: 'The app uses only what its core features need. It does not access your contacts, camera, microphone, or location.',
  },
  {
    title: 'Third parties',
    body: 'The app does not include advertising or analytics SDKs. Fonts are loaded from Google Fonts.',
  },
  {
    title: "Children's privacy",
    body: 'The app is not directed to children under 13 and does not knowingly collect personal information from them.',
  },
  {
    title: 'Changes to this policy',
    body: `We may update this policy. The latest version is always available in the app and at /privacy.html. Last updated: ${APP_INFO.policyDate}.`,
  },
  {
    title: 'Contact',
    body: `Questions about this policy: ${APP_INFO.email}`,
  },
];

export default function PrivacySheet({ onClose }) {
  return (
    <Sheet title="Privacy policy" subtitle={`Last updated ${APP_INFO.policyDate}`} onClose={onClose}>
      <p className="policy-intro">
        {APP_INFO.name} is developed by {APP_INFO.developer}. This policy explains how the app handles information.
      </p>
      {SECTIONS.map(s => (
        <section key={s.title} className="policy-section">
          <h3>{s.title}</h3>
          <p>{s.body}</p>
        </section>
      ))}
    </Sheet>
  );
}