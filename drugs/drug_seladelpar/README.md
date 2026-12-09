<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A05A&quot;,&quot;href&quot;:&quot;atc/A05A.md&quot;},{&quot;label&quot;:&quot;seladelpar&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Seladelpar_Wang2025_reference&quot;,&quot;label&quot;:&quot;Wang_2025_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_seladelpar/Seladelpar_Wang2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# seladelpar

- **generic name:** seladelpar
- **ATC codes:** `A05AX07`
- **DrugBank:** [DB12390](https://go.drugbank.com/drugs/DB12390) · **PubChem:** [CID 11236126](https://pubchem.ncbi.nlm.nih.gov/compound/11236126)
- **molar mass:** 444.47 g/mol (C21H23F3O5S) — DrugBank
- **groups:** approved, investigational

## About

Seladelpar is a peroxisome proliferator-activated receptor delta agonist used to treat primary biliary cholangitis. It is given by mouth in capsule form. The medication is available for medical use in the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27268037](https://www.wikidata.org/wiki/Q27268037), [Wikipedia](https://en.wikipedia.org/wiki/Seladelpar?oldid=1370536207) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| seladelpar | parent | 444.47 | C21H23F3O5S | DrugBank | [11236126](https://pubchem.ncbi.nlm.nih.gov/compound/11236126) | Wang_2025_PAGE |

## Start here

> **Wang_2025_PAGE_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> healthy participants, patients with hepatic impairment, and patients with primary biliary cholangitis, n = 488. [Run it in the simulator](drugs/drug_seladelpar/Seladelpar_Wang2025_reference.md?tab=Simulation) · [record](drugs/drug_seladelpar/Seladelpar_Wang2025_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: unreported model parameter default(s): ka</sub> | [Wang_2025_PAGE_reference](drugs/drug_seladelpar/Seladelpar_Wang2025_reference.md) | ▶ model + simulator | 1-compartment, oral | 4 | Xiaoning Wang et al., Population Pharmacokinetic Analysis of…, PAGE (2025) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=seladelpar).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |
| metabolism | liver | `CYP2C8` substrate, `CYP2C9` substrate, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` substrate, `SLC22A8` substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: PPARD (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 03:19 | 0:44 | 1/0/0 | 0/0/0 | 0/0/0 | 25,430/7,260 | einfracz / qwen3.8-27b | 9 | 0/10 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 27 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wang_2025_PAGE.pdf` | Xiaoning Wang et al., Population Pharmacokinetic Analysis of…, PAGE (2025) | popPK | 10 |  |  | The abstract explicitly reports quantitative population PK parameters including CL/F (12.6 L/h), V/F (84.4 L), and total Vd (110.3 L) for seladelpar. |

<sub>queue written 2026-12-07 03:18 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alamgir_2026 | irrelevant | 0 | 0 | The paper is a clinical review of therapies for Primary Biliary Cholangitis and does not report quantitative pharmacokinetic parameters for seladelpar. |
| popPK | Ashraf_2025 | irrelevant | 0 | 0 | The paper is a systematic review and meta-analysis of clinical efficacy (ALP/ALT levels) and safety, containing no pharmacokinetic parameters (CL, V, ka, etc.) for seladelpar. |
| popPK | Bolis_2026 | irrelevant | 0 | 0 | The text is a general review of Primary Biliary Cholangitis and does not mention seladelpar or any pharmacokinetic parameters. |
| popPK | Cetti_2025 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of lipid accumulation in HepG2 cells and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for seladelpar. |
| popPK | Cho_2025 | irrelevant | 0 | 0 | The paper is a narrative review of therapeutic options for Primary Biliary Cholangitis and does not report any quantitative pharmacokinetic parameters (CL, V, ka, etc.) for seladelpar. |
| popPK | Fiorucci_2024 | irrelevant | 0 | 0 | The paper is a review of bile acid-based therapies for PSC and mentions seladelpar only as a PPAR agonist under evaluation, without reporting any pharmacokinetic parameters. |
| popPK | Fiorucci_2024_2 | irrelevant | 0 | 0 | The paper is a review of Primary Biliary Cholangitis therapies and does not report quantitative pharmacokinetic parameters for seladelpar. |
| popPK | Floreani_2025 | irrelevant | 0 | 0 | The paper is a narrative review of investigational agents for primary biliary cholangitis and does not report original quantitative pharmacokinetic parameters for seladelpar. |
| popPK | Floreani_2025_2 | irrelevant | 0 | 0 | The paper is a clinical review of primary biliary cholangitis treatments and does not report any pharmacokinetic parameters for seladelpar. |
| popPK | Hirschfield_2023 | irrelevant | 0 | 0 | The paper is a Phase 3 clinical efficacy and safety study for seladelpar in primary biliary cholangitis and does not report pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Hirschfield_2024 | irrelevant | 0 | 0 | The paper is a Phase 3 clinical efficacy trial reporting biochemical response and pruritus scores, with no pharmacokinetic parameters (CL, V, ka, etc.) reported. |
| popPK | Honda_2025 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of PPAR coactivator recruitment and does not report any pharmacokinetic parameters for seladelpar. |
| popPK | Hoy_2024 | irrelevant | 0 | 0 | The paper is a regulatory approval summary (First Approval) and does not report original quantitative pharmacokinetic parameters or models for seladelpar. |
| popPK | Khoury_2025 | irrelevant | 2 | 0 | This is a narrative review of clinical efficacy and safety data, and the provided evidence contains no quantitative pharmacokinetic parameter values (CL, V, etc.). |
| popPK | Kremer_2024 | irrelevant | 0 | 0 | The study focuses on pharmacodynamic biomarkers (IL-31, bile acids) and pruritus outcomes, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for seladelpar. |
| popPK | Levy_2023 | irrelevant | 0 | 0 | The paper is a narrative review of treatment paradigms in Primary Biliary Cholangitis and does not report any quantitative pharmacokinetic parameters for seladelpar. |
| popPK | Sohal_2026 | irrelevant | 0 | 0 | The paper is a narrative review of therapies for primary biliary cholangitis and does not report any quantitative pharmacokinetic parameters for seladelpar. |
| popPK | Vuppalanchi_2024 | irrelevant | 0 | 0 | no_text gate: only 80 chars of text extracted (&lt; 400) |
| popPK | Vögelin_2025 | irrelevant | 0 | 0 | The paper is a narrative review of PBC therapies and does not report any quantitative pharmacokinetic parameters for seladelpar. |
| popPK | Warsop_2024 | irrelevant | 0 | 0 | The paper is a narrative review of PBC therapies that mentions seladelpar only as an emerging agent without reporting any pharmacokinetic parameters or numeric values. |
| PD | Warsop_2024 | not_relevant | 1 | 0 | The paper is a narrative review of therapies in PBC that mentions seladelpar only as an emerging agent without providing any specific pharmacodynamic data, exposure-response analysis, or numeric PD parameters. |
| popPK | Yu_2026 | irrelevant | 2 | 0 | The paper is a review of drug-drug interactions (DDIs) and reports only relative exposure changes (AUC ratios) for seladelpar, not absolute quantitative disposition parameters (CL, V, ka, t1/2) or a population PK model. |
| PGx | Yu_2026 | not_relevant | 0 | 0 | The paper reviews drug-drug interactions (DDIs) for 2024 FDA approvals and mentions seladelpar only as a transporter substrate, without reporting any pharmacogenomic effects on its PK or PD parameters. |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |
| PD | unknown_2024 | not_relevant | 0 | 0 | The paper discusses Elafibranor, not seladelpar, and does not report PD parameters for the target drug. |
| popPK | unknown_2025 | irrelevant | 0 | 0 | no_text gate: only 53 chars of text extracted (&lt; 400) |
| PD | unknown_2025 | not_relevant | 0 | 0 | The provided text is only a title and contains no data, analysis, or numeric parameters to assess pharmacodynamic relationships. |
| popPK | unknown_2025_2 | irrelevant | 0 | 0 | no_text gate: only 17 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bseladelpar%5D&amp;body=Drug%3A%20seladelpar%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_seladelpar%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 03:18 UTC</sub>
