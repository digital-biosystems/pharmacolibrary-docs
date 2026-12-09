<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;M01A&quot;,&quot;href&quot;:&quot;atc/M01A.md&quot;},{&quot;label&quot;:&quot;piroxicam&quot;}]"></div>

# piroxicam

- **generic name:** piroxicam
- **ATC codes:** `M01AC01`, `M02AA07`, `S01BC06`
- **DrugBank:** [DB00554](https://go.drugbank.com/drugs/DB00554) · **PubChem:** [CID 54676228](https://pubchem.ncbi.nlm.nih.gov/compound/54676228)
- **molar mass:** 331.346 g/mol (C15H13N3O4S) — DrugBank
- **groups:** approved, investigational

## About

Piroxicam is a non-steroidal anti-inflammatory drug of the oxicam class used to treat conditions like rheumatoid arthritis and osteoarthritis. It is usually taken by mouth and is well absorbed, but can also be applied topically as a gel or given by intramuscular injection for patients who cannot take oral medication. The medicine is marketed worldwide under many brand names.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q408676](https://www.wikidata.org/wiki/Q408676), [Wikipedia](https://en.wikipedia.org/wiki/Piroxicam?oldid=1316039180) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| piroxicam | parent | 331.346 | C15H13N3O4S | DrugBank | [54676228](https://pubchem.ncbi.nlm.nih.gov/compound/54676228) | Schiantarelli_1981, Szederkényi_2024 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human + animal" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Schiantarelli_1981_reference](drugs/drug_piroxicam/Piroxicam_Schiantarelli1981_reference.md) | — | 1-compartment (no model) | 2 | Schiantarelli P et al., Some pharmacokinetic properties and bio…, Arzneimittel-Forschung (1981) | — |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states skin_slab1, skin_slab2, skin_slab3</sub> | [Szederkényi_2024_nlmixr2lib](drugs/drug_piroxicam/Piroxicam_Szederknyi2024_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Szederkényi G et al., Mathematical modeling of transdermal de…, PloS one (2024) | [10.1371/journal.pone.0299501](https://doi.org/10.1371/journal.pone.0299501) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">pig</span> | [Baird_1989_ISC](drugs/drug_piroxicam/pd_Baird_1989_ISC.md) | short circuit current (bradykinin response) ← piroxicam · inhibition effect | — | Baird AW et al., Bradykinin stimulates electrogenic bica…, The Journal of pharmacology… (1989) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Wang_2000_PID](drugs/drug_piroxicam/pd_Wang_2000_PID.md) | pain relief ← piroxicam · delayed effect through an effect compartment | — | Wang D et al., Comparative population pharmacokinetic-…, Journal of clinical pharmac… (2000) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=piroxicam).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLCO2B1` inhibitor | DrugBank actor |
| distribution | blood | `ALB` unknown | DrugBank actor |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP2C8` substrate, `CYP2C9` substrate, `SLCO2B1` inhibitor | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `SLC22A6` inhibitor, `SLC22A8` inhibitor | DrugBank actor |
| excretion | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | mammary gland | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: PTGS1 (inhibitor), PTGS2 (inhibitor), SLC22A11 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 01:10 | 0:43 | 2/0/0 | 2/0/0 | 0/0/0 | 96,326/4,053 | einfracz / qwen3.8-27b | 15 | 2/1 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 34 matched, 16 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wang_2000.pdf` | Wang D et al., Comparative population pharmacokinetic-…, Journal of clinical pharmac… (2000) | popPK | 10 |  | [11075311](https://pubmed.ncbi.nlm.nih.gov/11075311) | The study reports population PK parameters (ka, half-life, model structure) for piroxicam in humans, with specific numeric values provided in the abstract for ka and t1/2, though central parameters like CL and V may be in the main text or figures not fully detailed here. |
| `Schiantarelli_1981.pdf` | Schiantarelli P et al., Some pharmacokinetic properties and bio…, Arzneimittel-Forschung (1981) | popPK | 9 |  | [6971114](https://pubmed.ncbi.nlm.nih.gov/6971114) | The study reports specific pharmacokinetic parameters for piroxicam, including plasma half-life in humans (~35 h), rodents (3-5.5 h), and specific compartmental half-lives in rabbits (0.67 h, 3.16 h). |

<sub>queue written 2026-10-07 01:10 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Baird_1989 | irrelevant | 0 | 0 | The study investigates bradykinin effects on guinea pig gallbladder ion transport, using piroxicam only as a cyclooxygenase inhibitor to confirm the mechanism, not as the subject drug for pharmacokinetic analysis. |
| popPK | Baird_2008 | irrelevant | 0 | 0 | The paper is a study on bradykinin's effects on intestinal ion transport where piroxicam is used only as a COX inhibitor to block prostaglandin synthesis, not as a PK subject. |
| popPK | Brayden_1994 | irrelevant | 0 | 0 | Piroxicam is used only as a prostaglandin synthetase inhibitor in an in-vitro electrophysiology study of rabbit Peyer's patches, with no pharmacokinetic parameters reported. |
| popPK | Cox_1994 | irrelevant | 0 | 0 | Piroxicam is used only as a tool to inhibit cyclo-oxygenase in an in-vitro study of CGRP receptors, with no pharmacokinetic parameters reported. |
| popPK | Imani_2022 | irrelevant | 0 | 0 | The study focuses on the synthesis and biological evaluation of piroxicam analogs as anti-HIV agents, not on the pharmacokinetics of piroxicam itself. |
| popPK | Kozjek_1987 | irrelevant | 3 | 0 | The study is a bioequivalence trial reporting only AUC and Cmax without specific numeric values for PK parameters like clearance or volume. |
| popPK | Leung_1999 | irrelevant | 0 | 0 | The study investigates the mechanism of serotonin-stimulated anion secretion in rat epididymal epithelium, where piroxicam is used only as a pharmacological tool to block prostaglandin synthesis, not as the subject of PK analysis. |
| popPK | Mirfazaelian_2006 | irrelevant | 1 | 0 | The paper describes a software algorithm and uses piroxicam data only for verification without reporting the specific numeric PK parameters in the provided text. |
| popPK | Odeberg_2004 | irrelevant | 1 | 0 | Piroxicam is used as a co-administered agent to investigate pharmacodynamic effects on desmopressin, not as the subject of pharmacokinetic analysis. |
| popPK | Szederkényi_2024 | irrelevant | 0 | 0 | The study is an in vitro ex vivo microfluidic diffusion model for transdermal delivery, not a pharmacokinetic study measuring systemic disposition parameters (CL, V, T1/2) for piroxicam. |
| popPK | Thürmann_1995 | irrelevant | 1 | 0 | Piroxicam is used only as a co-administered drug to study the pharmacokinetics of recombinant hirudin, with no quantitative PK parameters reported for piroxicam itself. |
| popPK | Wade_2010 | irrelevant | 0 | 0 | The study is a mechanistic investigation of Prokineticin-1 in rat intestine, using piroxicam only as a pharmacological tool to block prostaglandin receptors, with no pharmacokinetic parameters reported. |
| popPK | Wang_2000 | relevant | 10 | 4 | The study reports population PK parameters (ka, half-life, model structure) for piroxicam in humans, with specific numeric values provided in the abstract for ka and t1/2, though central parameters like CL and V may be in the main text or figures not fully detailed here. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpiroxicam%5D&amp;body=Drug%3A%20piroxicam%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_piroxicam%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 01:10 UTC</sub>
