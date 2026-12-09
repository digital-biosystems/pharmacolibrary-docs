<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01D&quot;,&quot;href&quot;:&quot;atc/J01D.md&quot;},{&quot;label&quot;:&quot;aztreonam&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Aztreonam_Zhang2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Zhang_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_aztreonam/Aztreonam_Zhang2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# aztreonam

- **generic name:** aztreonam
- **ATC codes:** `J01DF01`
- **DrugBank:** [DB00355](https://go.drugbank.com/drugs/DB00355) · **PubChem:** [CID 9568617](https://pubchem.ncbi.nlm.nih.gov/compound/9568617)
- **molar mass:** 435.433 g/mol (C13H17N5O8S2) — DrugBank
- **groups:** approved, investigational

## About

Aztreonam is a monobactam antibiotic used to treat serious infections caused by gram-negative bacteria, including sepsis and cystic fibrosis. It is administered by intravenous or intramuscular injection, and it can also be given by inhalation. It is authorised in the European Union and is available as a generic medication.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q418546](https://www.wikidata.org/wiki/Q418546), [Wikipedia](https://en.wikipedia.org/wiki/Aztreonam?oldid=1349491989) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| aztreonam | parent | 435.433 | C13H17N5O8S2 | DrugBank | [9568617](https://pubchem.ncbi.nlm.nih.gov/compound/9568617) | Das_2024, LopezArguello_2023, Xie_2025, Zhang_2023 |

## Start here

> **Zhang_2023_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> simulated adults; the source population PK analysis was conducted in patients with normal and impaired renal function, and the dosing regimens simulated are those studied in complicated intra-abdominal infection, n = 10000. [Run it in the simulator](drugs/drug_aztreonam/Aztreonam_Zhang2023_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_aztreonam/Aztreonam_Zhang2023_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Zhang_2023_nlmixr2lib](drugs/drug_aztreonam/Aztreonam_Zhang2023_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, IV | 4 | Zhang J et al., Pharmacokinetic/Pharmacodynamic Evaluat…, Pharmaceutics (2023) | [10.3390/pharmaceutics15010251](https://doi.org/10.3390/pharmaceutics15010251) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ reference](drugs/drug_aztreonam/Aztreonam_Zhang2023_reference.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states npbp1a, npbp1b, npbp2, npbp3, npbp4, n…</sub> | [LopezArguello_2023_nlmixr2lib_qsp](drugs/drug_aztreonam/Aztreonam_LopezArguello2023_nlmixr2lib_qsp.md) | — | nonlinear / manual (no model) | 0 | LopezArguello (2023) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_avi, peripheral1_avi</sub> | [Xie_2025_nlmixr2lib_avibactam](drugs/drug_aztreonam/Aztreonam_Xie2025_nlmixr2lib_avibactam.md) | — | nonlinear / manual (no model) | 0 | Xie R et al., Population pharmacokinetic/pharmacodyna…, Antimicrobial agents and ch… (2025) | [10.1128/aac.01950-24](https://doi.org/10.1128/aac.01950-24) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Das_2024_reference](drugs/drug_aztreonam/Aztreonam_Das2024_reference.md) | — | 3-compartment (no model) | 11 (+10 cov.) | Das S et al., Dose selection for aztreonam-avibactam,…, European journal of clinica… (2024) | [10.1007/s00228-023-03609-x](https://doi.org/10.1007/s00228-023-03609-x) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=aztreonam).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | skeletal muscle | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 13:42 | 0:00 | 3/2/0 | 0/0/0 | 0/0/0 | 3,074/29 | einfracz / qwen3.8-27b | 11 | 3/8 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 58 matched, 20 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 5  ·  extracted 1  ·  needs review 2  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zhang_2026_PAGE_2.pdf` | Tan Zhang et al., Population pharmacokinetic–based probab…, PAGE (2026) | popPK | 7 |  |  | The paper describes a population PK model for aztreonam, but the specific quantitative parameter values (estimates for CL, V, etc.) are not present in the extracted evidence. |

<sub>queue written 2026-12-06 23:37 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Barrasa_2024 | irrelevant | 0 | 0 | The study uses literature-sourced PK parameters for Monte Carlo simulations of multiple drugs (including aztreonam) to determine PK/PD breakpoints but does not report original quantitative PK parameter values (e.g., CL, V, ka) for aztreonam in the text. |
| popPK | Chauzy_2019 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic modeling of MIC checkerboard data, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Friedrich_1991 | relevant | 10 | 4 | Study reports PK parameters for aztreonam in humans, but specific numeric values for clearance, intercompartmental clearance, and half-life are not explicitly listed in the provided text, only volumes of distribution. |
| popPK | Fromage_2026 | irrelevant | 2 | 2 | The study is a Monte Carlo simulation that implements a previously published PopPK model (Xie et al.) without reporting the model's quantitative structural parameters (CL, V, Q) in the text or evidence. |
| popPK | Goutelle_2023 | irrelevant | 1 | 0 | The paper is a PK/PD simulation study using literature data that reports probability of target attainment (PTA) and dosing recommendations, but does not report original quantitative pharmacokinetic parameter values (CL, V, etc.) for aztreonam. |
| popPK | Kok_2025 | irrelevant | 0 | 0 | This is an in vitro pharmacodynamic study of P. aeruginosa using aztreonam as an antimicrobial agent; it does not report pharmacokinetic parameters (CL, V, etc.) for aztreonam itself. |
| popPK | Kong_2026 | irrelevant | 0 | 0 | The study focuses on antimicrobial susceptibility (MICs) and in vivo antibacterial efficacy (survival/bacterial load) in insect and mouse models, not on pharmacokinetic parameters (CL, V, etc.) for aztreonam. |
| popPK | Kunz_2026 | irrelevant | 1 | 0 | This is a pharmacodynamic study using an in vitro hollow-fiber infection model with simulated dosing, not a study reporting quantitative pharmacokinetic parameters (CL, V, etc.) for aztreonam in a biological system. |
| popPK | Morales_2022 | irrelevant | 2 | 0 | This is a scoping review of beta-lactam therapeutic targets in pediatric sepsis; aztreonam is mentioned only briefly in a case report summary without reporting specific population PK parameters (CL, V) for aztreonam as the primary subject. |
| popPK | Nichols_2018 | irrelevant | 1 | 0 | The paper is a review of avibactam PK/PD targets and uses aztreonam only as a partner drug for context; it does not report original quantitative PK parameters for aztreonam. |
| popPK | Principe_2022 | relevant | 4 | 5 | The paper is a review that reports specific numeric PK parameters (Vd, Cl) for aztreonam in a Phase 2 trial context, but lacks a full compartmental model or population analysis for the drug alone. |
| popPK | Raber_2026 | relevant | 5 | 2 | Paper describes a population PK model for aztreonam-avibactam and cites general PK properties (half-life, Vd), but specific quantitative parameter estimates (CL, V, Q) for the final model are referenced as published elsewhere or in supplementary material not provided. |
| popPK | Swabb_1983 | relevant | 8 | 4 | The study is a PK study of aztreonam in humans that reports half-lives and bioavailability but does not explicitly list the numeric values for clearance (CL) and volume (V). |
| popPK | Xie_2025 | relevant | 10 | 4 | The paper reports a population PK model for aztreonam in humans, but the specific numeric parameter estimates (CL, Vc, etc.) are located in Table S3, which is not included in the provided evidence. |
| popPK | Yang_2026 | irrelevant | 3 | 0 | The paper is a simulation study using published models, and the specific numeric population parameter values (tvCL, tvV, etc.) are in Table S1 (supplementary) which is not provided. |
| popPK | Zhang_2026_PAGE_2 | relevant | 7 | 0 | The paper describes a population PK model for aztreonam, but the specific quantitative parameter values (estimates for CL, V, etc.) are not present in the extracted evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baztreonam%5D&amp;body=Drug%3A%20aztreonam%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aztreonam%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 10:12 UTC</sub>
