'use client'

import useReveal from '@/components/useReveal'

/**
 * Startseite, Teil A – das Problem: Warum braucht ein Unternehmen LinderMedia?
 *
 * Steht vor den Projekten und wiederholt weder die Lösung (KompetenzSection)
 * noch die Referenzen. Aufgabe: Der Besucher erkennt sein eigenes Unternehmen.
 */
export default function ProblemSection() {
    const ref = useReveal<HTMLElement>({ threshold: 0.2 })

    return (
        <section id="auftritt" className="pbl" ref={ref}>
            <div className="pbl-inner">
                <p className="pbl-eye reveal" data-reveal>| Warum LinderMedia</p>
                <h2 className="pbl-h2 reveal" data-reveal>
                    Gute Produkte verdienen <strong>einen starken Auftritt.</strong>
                </h2>
                <div className="pbl-cols">
                    <div className="pbl-text reveal" data-reveal>
                        <p>
                            Viele Unternehmen leisten sehr gute Arbeit, mit starken Produkten oder
                            Dienstleistungen und jahrelanger Erfahrung. Nach außen sieht man das nicht
                            immer.
                        </p>
                        <p>
                            Eine Marke muss mehr leisten, als gut auszusehen. Sie soll Vertrauen
                            schaffen und zeigen, was ein Unternehmen besonders macht.
                        </p>
                    </div>
                    <div className="pbl-text reveal" data-reveal>
                        <p>
                            Hier setzen wir an. Wir entwickeln Markenauftritte und digitale Angebote,
                            die die Stärken eines Unternehmens herausarbeiten und seine Leistungen
                            verständlich machen.
                        </p>
                        <p className="pbl-strong">
                            Von der ersten Idee bis zur Umsetzung arbeiten Strategie, Design und
                            Technik bei uns zusammen. Das Ergebnis ist ein Auftritt aus einem Guss.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
