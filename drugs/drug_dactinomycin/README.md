<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01D&quot;,&quot;href&quot;:&quot;atc/L01D.md&quot;},{&quot;label&quot;:&quot;dactinomycin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Dactinomycin_Mondick2006_nlmixr2lib&quot;,&quot;label&quot;:&quot;Mondick_2006_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_dactinomycin/Dactinomycin_Mondick2006_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# dactinomycin

- **generic name:** dactinomycin
- **ATC codes:** `L01DA01`
- **DrugBank:** [DB00970](https://go.drugbank.com/drugs/DB00970) · **PubChem:** [CID 457193](https://pubchem.ncbi.nlm.nih.gov/compound/457193)
- **molar mass:** 1255.417 g/mol (C62H86N12O16) — DrugBank
- **groups:** approved, investigational

## About

Dactinomycin is a cytotoxic antibiotic used to treat several types of cancer, including testicular tumors and sarcomas. This chemotherapy agent is widely utilized in clinical practice and is listed on the World Health Organization's essential medicines list.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q186127](https://www.wikidata.org/wiki/Q186127), [Wikipedia](https://en.wikipedia.org/wiki/Dactinomycin?oldid=1379231789) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| dactinomycin | parent | 1255.42 | C62H86N12O16 | DrugBank | [457193](https://pubchem.ncbi.nlm.nih.gov/compound/457193) | Mondick_2006, Veal_2005 |

## Start here

> **Mondick_2006_nlmixr2lib** — <span class="pk-badge pk-badge--orange">Needs review</span> Pediatric / young-adult patients with Wilms' tumor or rhabdomyosarcoma receiving actinomycin-D (AMD) as part of standard chemotherapy. Age, gender, and body size were screened as potential covariates; only body-weight allometric scaling was retained in the final model. Infants under 12 months are un, n = 33. [Run it in the simulator](drugs/drug_dactinomycin/Dactinomycin_Mondick2006_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_dactinomycin/Dactinomycin_Mondick2006_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: T1_nlmixr2lib_cmax</sub> | [Mondick_2006_nlmixr2lib](drugs/drug_dactinomycin/Dactinomycin_Mondick2006_nlmixr2lib.md) | ▶ model + simulator | 3-compartment, IV | 6 | Mondick (2006) | — |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Mondick_2006_PAGE_reference](drugs/drug_dactinomycin/Dactinomycin_Mondick2006_reference.md) | — | 1-compartment (no model) | 0 | Mondick et al., Acknowledging Parameter Uncertainty in…, PAGE (2006) | — |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Veal_2005_reference](drugs/drug_dactinomycin/Dactinomycin_Veal2005_reference.md) | — | 1-compartment (no model) | 2 | Veal GJ et al., Pharmacokinetics of dactinomycin in a p…, Clinical cancer research :… (2005) | [10.1158/1078-0432.CCR-04-2546](https://doi.org/10.1158/1078-0432.CCR-04-2546) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=dactinomycin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate, `ABCG2` substrate, `SLC22A5` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate, `ABCC1` substrate, `ABCG2` substrate | DrugBank actor |
| distribution | lung | `ABCC1` substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | skeletal muscle | `SLC22A5` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor/substrate, `ABCG2` substrate | DrugBank actor |
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor/substrate, `SLC22A5` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor/substrate, `ABCG2` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ABCC6 (substrate), DNA (adduct), TOP1 (inhibitor), TOP2A (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 07:44 | 0:00 | 1/2/0 | 0/0/0 | 0/0/0 | 680/55 | einfracz / qwen3.8-27b | 1 | 0/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 3  ·  extracted 0  ·  needs review 1  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Barrett_2004_PAGE_2 | irrelevant | 0 | 0 | The provided evidence is a stub of a presentation abstract with no quantitative pharmacokinetic parameter values, only headings. |
| popPK | Chu_1999 | irrelevant | 0 | 0 | Dactinomycin is used only as a co-administered agent to induce endotoxemia for a hemodynamic study, with no pharmacokinetic parameters reported. |
| PGx | Chu_1999 | not_relevant | 0 | 0 | The paper studies hemodynamics in rats using dactinomycin as an endotoxin adjunct and does not report pharmacogenomic effects on dactinomycin PK/PD. |
| popPK | Dantonello_2009 | irrelevant | 0 | 0 | The paper is a clinical oncology trial reporting survival and response outcomes, containing no pharmacokinetic parameter values for dactinomycin. |
| PGx | Dantonello_2009 | not_relevant | 0 | 0 | The paper reports on an oncology clinical trial (CWS-91) involving chemotherapy but does not contain any pharmacogenomic data or analysis of gene variants affecting pharmacokinetic or pharmacodynamic parameters for dactinomycin. |
| popPK | Daw_2009 | irrelevant | 0 | 0 | The study focuses on renal function and carboplatin dosing, mentioning dactinomycin only as part of a background regimen without reporting its pharmacokinetic parameters. |
| PGx | Daw_2009 | not_relevant | 0 | 0 | The paper investigates renal function and carboplatin dosing in children with Wilms tumour, with no mention of pharmacogenomic variants affecting dactinomycin PK/PD. |
| popPK | Einhorn_1990 | irrelevant | 0 | 0 | The paper is a historical review of chemotherapy regimens for testicular cancer and does not contain any pharmacokinetic data or quantitative disposition parameters for dactinomycin. |
| PGx | Einhorn_1990 | not_relevant | 0 | 0 | The text discusses treatment outcomes and regimen changes for testicular cancer but contains no information regarding gene variants or pharmacogenomics. |
| popPK | Filosa_2025 | irrelevant | 0 | 0 | The study focuses on the chemical stability and decay of cyclophosphamide and etoposide solutions, not the pharmacokinetics of dactinomycin. |
| PGx | Filosa_2025 | not_relevant | 0 | 0 | The paper focuses on the chemical stability and decay of Cyclophosphamide and Etoposide, containing no information on dactinomycin or pharmacogenomic effects. |
| popPK | Labombarda_2025 | irrelevant | 0 | 0 | The paper is a pharmacovigilance disproportionality analysis of cardiac toxicity reports and contains no pharmacokinetic parameter values for dactinomycin. |
| PGx | Labombarda_2025 | not_relevant | 0 | 0 | The paper analyzes post-marketing safety signals for cardiac toxicity associated with dactinomycin and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Mosende_1977 | irrelevant | 0 | 0 | The study reports clinical efficacy and toxicity of a chemotherapy regimen, not pharmacokinetic disposition parameters. |
| PGx | Mosende_1977 | not_relevant | 0 | 0 | The paper reports clinical outcomes of a chemotherapy combination and does not analyze genetic variants or their impact on dactinomycin PK/PD parameters. |
| popPK | Raine_1991 | irrelevant | 0 | 0 | The paper is a clinical case series describing a toxicity syndrome (hepatopathy-thrombocytopenia) and contains no pharmacokinetic parameters (CL, V, etc.) for dactinomycin. |
| PGx | Raine_1991 | not_relevant | 0 | 0 | The paper describes a clinical complication (hepatopathy-thrombocytopenia) associated with dactinomycin use but does not investigate any gene variants or genotypes and their effects on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Veal_2005 | not_relevant | 0 | 0 | The study characterizes general pharmacokinetics and toxicity relationships in a pediatric population but does not investigate or report any influence of specific gene variants or genotypes (pharmacogenomics). |
| popPK | Walsh_2015_PAGE | relevant | 9 | 4 | The paper describes a PBPK model for dactinomycin (actinomycin D) in pediatric patients and reports a specific AUC value (93 ng/mL.h) in the text, though full compartmental parameter values are not listed. |
| popPK | Wu_2005 | irrelevant | 0 | 0 | This is a clinical review of Wilms' tumor management that mentions dactinomycin as a treatment agent but contains no pharmacokinetic data or parameter values. |
| PGx | Wu_2005 | not_relevant | 0 | 0 | The paper is a clinical review of Wilms' tumor management and contains no information on pharmacogenomics or genetic variants affecting drug PK/PD. |
| popPK | Zhang_2010_PAGE_2 | relevant | 7 | 2 | Paper describes a PK study on dactinomycin (AMD) in children with a 3-compartment model, but specific quantitative parameter values (CL, V, t1/2) are not explicitly listed in the provided text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdactinomycin%5D&amp;body=Drug%3A%20dactinomycin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dactinomycin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 06:46 UTC</sub>
