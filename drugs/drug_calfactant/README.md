<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Calfactant&quot;}]"></div>

# Calfactant

- **generic name:** Calfactant
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB06415](https://go.drugbank.com/drugs/DB06415) · **PubChem:** none
- **groups:** approved, investigational

## About

**Description.** Calfactant is a sterile, non-pyrogenic lung surfactant intended for intratracheal instillation. It is an off-white suspension of an extract of natural surfactant from calf lungs suspended in 0.9% saline. Each milliliter of calfactant contains 35mg of phospholipids (including 26 mg phosphatidylcholine of which 16 mg is disaturated phosphatidylcholine) and 0.65mg of proteins including surfactant-associated proteins B and C.

Calfactant is approved for use in the United States of America. It is used to prevent or treat respiratory distress syndrome in premature infants with lung surfactant deficiency. Calfactant has been shown to decrease the incidence of respiratory distress syndrome, mortality due to respiratory distress syndrome, and air leaks associated with respiratory distress syndrome in clinical trials. It adsorbs to the air:fluid interface in the lungs and works to reduce surface tension, in a manner similar to endogenous pulmonary surfactant.

**Indication.** Calfactant is indicated for prophylaxis therapy to prevent respiratory distress syndrome (RDS) in premature infants <29 weeks of gestational age with low lung surfactant and at high risk for RDS. Calfactant therapy is also indicated for the treatment of respiratory distress syndrome in infants 72 hours or less of age with RDS confirmed by clinical and radiologic findings and requiring endotracheal intubation.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB06415">DrugBank DB06415</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=calfactant).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | lung | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | lung | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 15:10 | 3:30 | 0/0/0 | 0/0/0 | 0/0/0 | 69,182/3,204 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 23 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Griese_1995.pdf` | Griese M et al., Pharmacokinetics of bovine surfactant i…, American journal of respira… (1995) | popPK | 5 | [10.1164/ajrccm.152.3.7663782](https://doi.org/10.1164/ajrccm.152.3.7663782) | [7663782](https://pubmed.ncbi.nlm.nih.gov/7663782) | The study reports lung pharmacokinetic parameters (half-life) for Alveofact (calfactant) in neonates, with specific numeric values provided in the text. |

<sub>queue written 2026-12-11 15:09 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chen_2017 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of paclitaxel, not calfactant. |
| popPK | Corcoran_2012 | irrelevant | 0 | 0 | This is an imaging study of aerosol deposition and dispersion, not a pharmacokinetic study reporting disposition parameters for calfactant. |
| popPK | Couffignal_2019 | irrelevant | 0 | 0 | The study reports population PK parameters for lithium, not calfactant. |
| popPK | Erpenbeck_2005 | irrelevant | 0 | 0 | The study investigates the immunological effects of surfactant protein D on phagocytosis and does not report any pharmacokinetic parameters for calfactant. |
| popPK | Fajriaty_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and molecular docking of Calophyllum soulattri extract, not the pharmacokinetics of the drug calfactant. |
| popPK | Fan_2011 | irrelevant | 0 | 0 | The study is an in vitro biophysical/toxicological investigation of nanoparticle interactions with surfactant (Infasurf/calfactant) and does not report pharmacokinetic disposition parameters (CL, V, etc.) for calfactant. |
| popPK | Gonsalves_2023 | irrelevant | 0 | 0 | The study focuses on the delivery of gemcitabine and paclitaxel using lung surfactant-coated nanoparticles, not the pharmacokinetics of calfactant itself. |
| popPK | Guardado_2025 | irrelevant | 0 | 0 | The study focuses on acetaminophen metabolites in premature infants and does not involve calfactant. |
| popPK | Günther_1993 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study on the effect of surfactants on fibrinogen cleavage and contains no pharmacokinetic parameters for calfactant. |
| popPK | Häfner_1995 | irrelevant | 0 | 0 | The study is a physiological comparison of lung surfactant preparations in a rat ARDS model, reporting gas exchange metrics (PaO2) and ventilatory parameters, not the pharmacokinetic disposition (CL, V, t1/2) of calfactant or any other specific drug. |
| popPK | Häfner_1999 | irrelevant | 0 | 0 | The study evaluates the physiological efficacy (oxygenation and histology) of surfactant therapy in an animal model of ARDS and does not report any pharmacokinetic parameters (clearance, volume, half-life) for calfactant or any other surfactant. |
| popPK | Kunes_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fluorescein in pigs, not calfactant. |
| popPK | Novotny_1995 | relevant | 4 | 5 | Study measures pulmonary clearance of exogenous surfactant in rabbits, which is a PK disposition parameter, but uses radiolabeling/wash methods rather than compartmental modeling or standard CL/V reporting. |
| popPK | Ricci_2017 | irrelevant | 0 | 0 | The paper evaluates Poractant alfa and Bovactant (not calfactant) as the subject drugs, and no PK parameters for calfactant are reported. |
| popPK | Sherman_1994 | irrelevant | 0 | 0 | The paper reports on the microbiological and immunological effects of surfactants on GBS infection, not the pharmacokinetic parameters of calfactant. |
| popPK | Thomas_2010 | irrelevant | 0 | 0 | The study is a post-hoc analysis of oxygenation indices for defining acute lung injury in children, not a pharmacokinetic study of calfactant. |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcalfactant%5D&amp;body=Drug%3A%20calfactant%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_calfactant%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
