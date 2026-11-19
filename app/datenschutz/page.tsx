import type { CSSProperties } from 'react'
import { GA_ID } from '@/lib/consent'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
    title: 'Datenschutzerklärung',
    description: 'Datenschutzerklärung von LinderMedia: Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO, zu Hosting, Kontaktformular und Ihren Rechten.',
    alternates: { canonical: '/datenschutz' },
    robots: { index: true, follow: true },
}

const h1: CSSProperties = { fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, letterSpacing: '-0.02em', textTransform: 'uppercase', color: '#fff', marginBottom: '2.5rem' }
const h2: CSSProperties = { fontSize: '1.15rem', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', color: '#ff6b35', margin: '2.4rem 0 0.8rem' }
const p: CSSProperties = { fontSize: '1rem', fontWeight: 300, lineHeight: 1.8, color: 'rgba(255,255,255,0.75)' }

export default function DatenschutzPage() {
    return (
        <main style={{ minHeight: '100vh', background: '#020810', padding: '6rem var(--px) 6rem', fontFamily: 'var(--font-barlow), sans-serif' }}>
            <div style={{ maxWidth: '760px', margin: '0 auto' }}>
                <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#ff6b35', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', textDecoration: 'none', marginBottom: '3rem' }}>
                    ← Zur Startseite
                </Link>

                <h1 style={h1}>Datenschutzerklärung</h1>

                <p style={p}>
                    Der Schutz Ihrer personenbezogenen Daten ist uns wichtig. Nachfolgend informieren wir Sie
                    gemäß der Datenschutz-Grundverordnung (DSGVO) über Art, Umfang und Zweck der Verarbeitung
                    personenbezogener Daten auf dieser Website.
                </p>

                <h2 style={h2}>1. Verantwortlicher</h2>
                <p style={p}>
                    LinderMedia<br />
                    Dipl.-Ing. Andreas Linder<br />
                    Schloßstraße 31, D – 56459 Pottum<br />
                    Telefon: <a href="tel:+4915567850306" style={{ color: '#fff', textDecoration: 'none' }}>+49 (0) 155. 678 503 06</a><br />
                    E-Mail: <a href="mailto:hello@lindermedia.de" style={{ color: '#fff', textDecoration: 'none' }}>hello@lindermedia.de</a>
                </p>

                <h2 style={h2}>2. Erhebung und Speicherung von Zugriffsdaten</h2>
                <p style={p}>
                    Beim Aufruf dieser Website werden durch den Hosting-Provider automatisch Informationen in
                    Server-Logfiles gespeichert (z. B. IP-Adresse, Datum und Uhrzeit des Zugriffs, aufgerufene
                    Seite, verwendeter Browser). Diese Verarbeitung erfolgt zur Gewährleistung eines
                    störungsfreien Betriebs und der Sicherheit auf Grundlage unseres berechtigten Interesses
                    (Art. 6 Abs. 1 lit. f DSGVO). Diese Website wird gehostet bei der Hetzner Online GmbH,
                    Industriestr. 25, 91710 Gunzenhausen, Deutschland. Die Verarbeitung erfolgt ausschließlich
                    auf Servern innerhalb der Europäischen Union, eine Übermittlung in Drittstaaten findet
                    dadurch nicht statt. Details entnehmen Sie der Datenschutzerklärung von Hetzner unter{' '}
                    <a href="https://www.hetzner.com/de/legal/privacy-policy/" target="_blank" rel="noopener noreferrer" style={{ color: '#fff', textDecoration: 'underline' }}>
                        hetzner.com/de/legal/privacy-policy
                    </a>.
                </p>

                <h2 style={h2}>3. Kontaktformular &amp; Kontaktaufnahme</h2>
                <p style={p}>
                    Wenn Sie uns über das Kontaktformular oder per E-Mail Anfragen zukommen lassen, werden Ihre
                    Angaben (z. B. Name, Unternehmen, E-Mail-Adresse und Ihre Nachricht) zum Zweck der
                    Bearbeitung der Anfrage und für den Fall von Anschlussfragen gespeichert. Rechtsgrundlage
                    ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) bzw. Art. 6 Abs. 1 lit. f DSGVO
                    (berechtigtes Interesse an der Beantwortung). Die Daten werden gelöscht, sobald sie für die
                    Zweckerreichung nicht mehr erforderlich sind. Das Kontaktformular wird verschlüsselt (HTTPS)
                    übertragen; die Anfrage wird per E-Mail an uns zugestellt und nicht in einer Datenbank auf
                    dieser Website gespeichert. Unser E-Mail-Postfach betreibt die ALL-INKL.COM – Neue Medien
                    Münnich, Hauptstraße 68, 02742 Friedersdorf, als Auftragsverarbeiter (Art. 28 DSGVO).
                </p>

                <h2 style={h2}>4. Cookies, Einwilligung und externe Dienste</h2>
                <p style={p}>
                    Diese Website verwendet keine Social-Media-Plugins und bindet keine eingebetteten Inhalte
                    Dritter ein. Die verwendete Schriftart wird vom eigenen Server ausgeliefert; beim Aufruf der
                    Seite wird keine Verbindung zu Schriftdiensten Dritter aufgebaut.
                </p>
                <p style={p}>
                    <strong>Cookie-Banner.</strong> Ihre Entscheidung im Cookie-Banner speichern wir im lokalen
                    Speicher Ihres Browsers (Schlüssel „lm-consent“, Gültigkeit 12 Monate). Das ist technisch
                    erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG; Art. 6 Abs. 1 lit. c und f DSGVO). Über den Link
                    „Cookie-Einstellungen“ am Ende jeder Seite können Sie Ihre Entscheidung jederzeit ändern oder
                    widerrufen.
                </p>
                {GA_ID ? (
                    <p style={p}>
                        <strong>Google Analytics 4.</strong> Mit Ihrer Einwilligung nutzen wir Google Analytics 4
                        der Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland, zur
                        statistischen Auswertung der Nutzung dieser Website. Dabei werden Cookies gesetzt und
                        Daten wie aufgerufene Seiten, Verweildauer, Herkunft, Gerätetyp und ungefährer Standort
                        verarbeitet. Die Verwendung der Daten für Werbezwecke ist deaktiviert (Google-Signale
                        und Anzeigenpersonalisierung aus). Eine Übermittlung an Google LLC in den USA ist
                        möglich; sie stützt sich auf den Angemessenheitsbeschluss zum EU-US Data Privacy
                        Framework. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO,
                        § 25 Abs. 1 TDDDG). Ohne Ihre Einwilligung wird Google Analytics nicht geladen und es
                        findet keine Verbindung zu Google statt. Wir messen unter anderem Seitenaufrufe, das
                        Absenden des Kontaktformulars sowie Klicks auf die E-Mail-Adresse und die Telefonnummer.
                        Die Daten werden in Google Analytics 14 Monate gespeichert und danach automatisch gelöscht.
                    </p>
                ) : (
                    <p style={p}>
                        Diese Website setzt keine Cookies zu Analyse- oder Werbezwecken ein und bindet keine
                        Tracking-Dienste ein.
                    </p>
                )}

                <h2 style={h2}>5. Ihre Rechte</h2>
                <p style={p}>
                    Sie haben das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17),
                    Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie Widerspruch
                    gegen die Verarbeitung (Art. 21 DSGVO). Eine erteilte Einwilligung können Sie jederzeit mit
                    Wirkung für die Zukunft widerrufen.
                </p>

                <h2 style={h2}>6. Beschwerderecht bei der Aufsichtsbehörde</h2>
                <p style={p}>
                    Ihnen steht ein Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde zu, insbesondere in
                    dem Mitgliedstaat Ihres Aufenthaltsorts, Ihres Arbeitsplatzes oder des Orts des mutmaßlichen
                    Verstoßes.
                </p>

                <h2 style={h2}>7. Aktualität</h2>
                <p style={p}>
                    Diese Datenschutzerklärung wird bei Bedarf angepasst, um sie an geänderte rechtliche oder
                    technische Rahmenbedingungen anzupassen.
                </p>
                <p style={{ ...p, marginTop: '0.8rem' }}>Stand: November 2026</p>

            </div>
        </main>
    )
}
