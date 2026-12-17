<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;gemtuzumab ozogamicin&quot;}]"></div>

# gemtuzumab ozogamicin

- **generic name:** gemtuzumab ozogamicin
- **ATC codes:** `L01FX02`, `L01XC05`
- **DrugBank:** [DB00056](https://go.drugbank.com/drugs/DB00056) · **PubChem:** none

## About

Gemtuzumab ozogamicin is an antibody-drug conjugate used to treat acute myeloid leukemia. It is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q412685](https://www.wikidata.org/wiki/Q412685), [Wikipedia](https://en.wikipedia.org/wiki/Gemtuzumab_ozogamicin?oldid=1370568696) (CC BY-SA 4.0), the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| hP67.6 | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: Cl</sub> | [Dowell_2000_PAGE_reference](drugs/drug_gemtuzumab_ozogamicin/GemtuzumabOzogamicin_Dowell2000_reference.md) | held back | 2-compartment, oral | 4 | J.A. Dowell et al., A Population Pharmacokinetic Analysis O…, PAGE (2000) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states target, complex, cells</sub> | [Jager_2011_nlmixr2lib](drugs/drug_gemtuzumab_ozogamicin/GemtuzumabOzogamicin_Jager2011_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Jager (2011) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Fostvedt_2019_platelet_count](drugs/drug_gemtuzumab_ozogamicin/pd_Fostvedt_2019_platelet_count.md) | platelet count ← total hP67.6 antibody · indirect response — drug inhibits the production of platelet count | model (no simulator) | Fostvedt LK et al., Pharmacokinetic/Pharmacodynamic Modelin…, Clinical pharmacology and t… (2019) | [10.1002/cpt.1500](https://doi.org/10.1002/cpt.1500) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span> | [Gómez-Castañeda_2022_viable_cells](drugs/drug_gemtuzumab_ozogamicin/pd_G_mez_Casta_eda_2022_viable_cells.md) | viable cells ← gemtuzumab-ozogamicin · inhibition effect | — | Gómez-Castañeda E et al., Tyrosine Kinase Inhibitor Independent G…, Cancers (2022) | [10.3390/cancers14215253](https://doi.org/10.3390/cancers14215253) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Fostvedt_2019_ALB](drugs/drug_gemtuzumab_ozogamicin/pd_Fostvedt_2019_ALB.md) | grade ≥ 3 hypoalbuminemia ← total hP67.6 antibody · categorical (graded) response model | — | Fostvedt LK et al., Pharmacokinetic/Pharmacodynamic Modelin…, Clinical pharmacology and t… (2019) | [10.1002/cpt.1500](https://doi.org/10.1002/cpt.1500) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Fostvedt_2019_AST](drugs/drug_gemtuzumab_ozogamicin/pd_Fostvedt_2019_AST.md) | grade ≥ 3 aspartate transaminase (AST) ← total hP67.6 antibody · categorical (graded) response model | — | Fostvedt LK et al., Pharmacokinetic/Pharmacodynamic Modelin…, Clinical pharmacology and t… (2019) | [10.1002/cpt.1500](https://doi.org/10.1002/cpt.1500) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Fostvedt_2019_BF](drugs/drug_gemtuzumab_ozogamicin/pd_Fostvedt_2019_BF.md) | blast-free status ← total hP67.6 antibody · categorical (graded) response model | — | Fostvedt LK et al., Pharmacokinetic/Pharmacodynamic Modelin…, Clinical pharmacology and t… (2019) | [10.1002/cpt.1500](https://doi.org/10.1002/cpt.1500) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Fostvedt_2019_Bilirubin](drugs/drug_gemtuzumab_ozogamicin/pd_Fostvedt_2019_Bilirubin.md) | grade ≥ 3 bilirubinemia ← total hP67.6 antibody · categorical (graded) response model | — | Fostvedt LK et al., Pharmacokinetic/Pharmacodynamic Modelin…, Clinical pharmacology and t… (2019) | [10.1002/cpt.1500](https://doi.org/10.1002/cpt.1500) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Fostvedt_2019_CR_CRp](drugs/drug_gemtuzumab_ozogamicin/pd_Fostvedt_2019_CR_CRp.md) | complete remission (CR) or complete remission with platelet recovery (CRp) ← total hP67.6 antibody · categorical (graded) response model | — | Fostvedt LK et al., Pharmacokinetic/Pharmacodynamic Modelin…, Clinical pharmacology and t… (2019) | [10.1002/cpt.1500](https://doi.org/10.1002/cpt.1500) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Fostvedt_2019_VOD](drugs/drug_gemtuzumab_ozogamicin/pd_Fostvedt_2019_VOD.md) | venous-occlusive disease (VOD) ← total hP67.6 antibody · categorical (graded) response model | — | Fostvedt LK et al., Pharmacokinetic/Pharmacodynamic Modelin…, Clinical pharmacology and t… (2019) | [10.1002/cpt.1500](https://doi.org/10.1002/cpt.1500) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=gemtuzumab_ozogamicin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | brain | `CYP2D6` inhibitor | not captured |
| metabolism | kidney | `CYP3A5` inhibitor | not captured |
| metabolism | liver | `CYP1A2` inhibitor, `CYP2A6` inhibitor, `CYP2C19` inhibitor, `CYP2C8` inhibitor, `CYP2C9` inhibitor, `CYP2D6` inhibitor, `CYP3A4` inhibitor, `CYP3A5` inhibitor | not captured |
| metabolism | small intestine | `CYP3A4` inhibitor, `CYP3A5` inhibitor | not captured |

<sub>Actors without a tissue in the table: CD33 (binder).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 09:04 | 0:34 | 2/0/0 | 8/0/0 | 0/0/0 | 7,606/4,799 | einfracz / qwen3.8-27b | 2 | 2/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Dowell_2000_PAGE.pdf` | J.A. Dowell et al., A Population Pharmacokinetic Analysis O…, PAGE (2000) | popPK | 10 |  |  | The paper reports specific population PK parameter estimates (CL, V1, Q, V2) for gemtuzumab ozogamicin in human patients. |

<sub>queue written 2026-12-08 09:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Fostvedt_2019 | irrelevant | 2 | 0 | The paper focuses on pharmacodynamic and exposure-response modeling; while it references a population PK model, it does not report the quantitative PK parameters (CL, V, Q) for gemtuzumab ozogamicin itself within the provided text. |
| PGx | Fostvedt_2019 | not_relevant | 0 | 0 | The paper focuses on PK/PD modeling for dosing optimization and exposure-response relationships but does not report pharmacogenomic effects (gene variants/genotypes) on these parameters. |
| popPK | Gómez-Castañeda_2022 | irrelevant | 0 | 0 | This is an in-vitro drug-response study and reports no gemtuzumab-ozogamicin disposition parameters. |
| popPK | Hedrich_2018 | irrelevant | 2 | 0 | The paper is a review discussing the class of antibody-drug conjugates and mentions gemtuzumab ozogamicin as an approved therapy, but does not provide original quantitative pharmacokinetic parameter values or models for the drug in the provided evidence. |
| PGx | Hedrich_2018 | not_relevant | 0 | 0 | The paper is a general review of antibody-drug conjugate PK/PD modeling and does not report pharmacogenomic effects on gemtuzumab ozogamicin. |
| popPK | Hibma_2019 | relevant | 10 | 2 | The paper describes a population PK study of gemtuzumab ozogamicin with quantitative models, but the specific numeric parameter values (CL, V, etc.) are not listed in the provided abstract text. |
| PGx | Hibma_2019 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic model for gemtuzumab ozogamicin but does not include genetic variants or genotypes as covariates. |
| popPK | Jager_2009_PAGE | irrelevant | 2 | 0 | The paper describes a mechanism-based pharmacodynamic model (CD33 binding/efflux) rather than standard population PK disposition parameters, and no specific numeric PK values (CL, V, half-life) for gemtuzumab ozogamicin are provided in the text. |
| popPK | Masters_2019 | relevant | 10 | 0 | The paper describes a population PK model for gemtuzumab ozogamicin with quantitative parameters (CL, V), but the specific numeric values are not present in the provided abstract/text. |
| PGx | Masters_2019 | not_relevant | 0 | 0 | The paper describes population pharmacokinetics based on demographic factors (e.g., body weight) but does not report any pharmacogenomic effects or gene variants. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgemtuzumab_ozogamicin%5D&amp;body=Drug%3A%20gemtuzumab_ozogamicin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gemtuzumab_ozogamicin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 09:03 UTC</sub>
