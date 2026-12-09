<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;alpelisib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Alpelisib_DeBuck2013_reference&quot;,&quot;label&quot;:&quot;DeBuck_2013_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_alpelisib/Alpelisib_DeBuck2013_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# alpelisib

- **generic name:** alpelisib
- **ATC codes:** `L01EM03`, `L01XE`
- **DrugBank:** [DB12015](https://go.drugbank.com/drugs/DB12015) · **PubChem:** [CID 56649450](https://pubchem.ncbi.nlm.nih.gov/compound/56649450)
- **molar mass:** 441.47 g/mol (C19H22F3N5O2S) — DrugBank
- **groups:** approved, investigational

## About

Alpelisib is a protein kinase inhibitor, specifically a phosphatidylinositol-3-kinase inhibitor, used to treat breast cancer. It is administered orally. The drug is authorised in the European Union and is used to treat breast neoplasms.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27074391](https://www.wikidata.org/wiki/Q27074391), [Wikipedia](https://en.wikipedia.org/wiki/Alpelisib?oldid=1374008773) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| alpelisib | parent | 441.47 | C19H22F3N5O2S | DrugBank | [56649450](https://pubchem.ncbi.nlm.nih.gov/compound/56649450) | DeBuck_2013_PAGE |

## Start here

> **DeBuck_2013_PAGE_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> adults with advanced solid malignancies. [Run it in the simulator](drugs/drug_alpelisib/Alpelisib_DeBuck2013_reference.md?tab=Simulation) · [record](drugs/drug_alpelisib/Alpelisib_DeBuck2013_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: unreported model parameter default(s): ka</sub> | [DeBuck_2013_PAGE_reference](drugs/drug_alpelisib/Alpelisib_DeBuck2013_reference.md) | ▶ model + simulator | 1-compartment, oral | 2 | Stefan S.S. De Buck et al., Population pharmacokinetics and pharmac…, PAGE (2013) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=alpelisib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor, `ABCG2` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor, `ABCG2` substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor, `ABCG2` substrate | DrugBank actor |
| metabolism | liver | `CYP2C19` inhibitor, `CYP2C8` inhibitor, `CYP2C9` inducer, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor, `ABCG2` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ESR1 (modulator), PIK3CA (inhibitor), PIK3R1 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 23:15 | 0:38 | 1/0/0 | 0/0/0 | 0/0/0 | 21,196/5,546 | einfracz / qwen3.8-27b | 6 | 0/1 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 96 matched, 12 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `DeBuck_2013_PAGE.pdf` | Stefan S.S. De Buck et al., Population pharmacokinetics and pharmac…, PAGE (2013) | popPK | 10 |  |  | The paper reports quantitative population PK parameters (CL=10 L/h, V=108 L, MTT, etc.) for BYL719 (alpelisib) in humans directly in the abstract text. |

<sub>queue written 2026-12-07 23:15 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bhagwat_2025 | irrelevant | 0 | 0 | The study focuses on imlunestrant, and alpelisib is only used as a comparator in combination studies without specific pharmacokinetic parameter reporting. |
| PGx | Bhagwat_2025 | not_relevant | 0 | 0 | The paper focuses on the pharmacology of imlunestrant and does not report pharmacogenomic effects on the PK or PD of alpelisib. |
| popPK | Dehghani-Ghahnaviyeh_2024 | irrelevant | 0 | 0 | The paper is an in-silico structural and binding affinity study of alpelisib analogs, not a pharmacokinetic study with disposition parameters. |
| PGx | Dehghani-Ghahnaviyeh_2024 | not_relevant | 0 | 0 | The paper focuses on in-silico molecular simulations and binding affinity predictions for alpelisib analogs, with no data on pharmacogenomic effects on PK or PD parameters. |
| popPK | Gajewska_2020 | relevant | 9 | 2 | The paper describes a PBPK model and popPK parameter estimation for alpelisib in humans, but the specific numeric values for clearance, volume, and other PK parameters are not listed in the provided abstract text. |
| PGx | Gajewska_2020 | not_relevant | 0 | 0 | The paper describes a PBPK model for alpelisib in healthy volunteers focusing on food effects and pH, containing no pharmacogenomic data. |
| popPK | Gough_2024 | irrelevant | 0 | 0 | The study focuses on vepdegestrant (ARV-471), using alpelisib only as a comparator agent in combination efficacy studies without reporting its pharmacokinetic parameters. |
| PGx | Gough_2024 | not_relevant | 0 | 0 | The paper reports preclinical efficacy of vepdegestrant and does not investigate pharmacogenomic effects on the PK/PD of alpelisib. |
| popPK | Lee_2023 | irrelevant | 0 | 0 | The text is a commentary on a preclinical mechanistic/efficacy study and does not contain pharmacokinetic parameters for alpelisib. |
| PGx | Lee_2023 | not_relevant | 0 | 0 | The text is a commentary on preclinical combination therapy efficacy, containing no pharmacogenomic data regarding PK or PD parameters of alpelisib. |
| popPK | Marbury_2023 | relevant | 9 | 2 | This is a human alpelisib PK study, but numeric CL/F and Vz/F values are absent from the supplied evidence. |
| popPK | Millen_2023 | irrelevant | 0 | 0 | The study is an in vitro investigation of cancer organoids and does not report pharmacokinetic parameters for alpelisib. |
| PGx | Millen_2023 | not_relevant | 2 | 5 | The paper tests alpelisib response in organoids and notes that PIK3CA mutations did not predict response, but it does not report quantitative pharmacokinetic (PK) or pharmacodynamic (PD) parameter changes driven by specific gene variants in a pharmacogenomic context. |
| popPK | Yu_2024 | irrelevant | 0 | 0 | The paper is an in-vitro and preclinical mechanistic study focusing on FOXK2 biology and chemoresistance, using alpelisib only as a drug tool for combination therapy, without reporting any pharmacokinetic parameters for alpelisib. |
| PGx | Yu_2024 | not_relevant | 2 | 0 | The paper reports pharmacodynamic synergy between alpelisib and other agents in the context of FOXK2 overexpression/amplification, but it does not report a pharmacogenomic effect (change in PK/PD parameter) specifically linked to a human gene variant or genotype. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The study focuses on nanoparticle drug delivery, release kinetics, and efficacy in an endometriosis model, but does not report pharmacokinetic disposition parameters (CL, V, t1/2) for the drug alpelisib itself. |
| PGx | Zhang_2026 | not_relevant | 0 | 0 | The paper focuses on the design of a nanoparticle delivery system for alpelisib in a rat endometriosis model and does not report any human pharmacogenomic effects or gene-variant interactions on pharmacokinetic or pharmacodynamic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balpelisib%5D&amp;body=Drug%3A%20alpelisib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_alpelisib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 23:15 UTC</sub>
