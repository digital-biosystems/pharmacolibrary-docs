<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A05A&quot;,&quot;href&quot;:&quot;atc/A05A.md&quot;},{&quot;label&quot;:&quot;elafibranor&quot;}]"></div>

# elafibranor

- **generic name:** elafibranor
- **ATC codes:** `A05AX06`
- **DrugBank:** [DB05187](https://go.drugbank.com/drugs/DB05187) · **PubChem:** [CID 9864881](https://pubchem.ncbi.nlm.nih.gov/compound/9864881)
- **molar mass:** 384.49 g/mol (C22H24O4S) — DrugBank
- **groups:** approved, investigational

## About

Elafibranor is a bile therapy medication used to treat primary biliary cholangitis. It is given orally as a tablet. It is authorised in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q15409440](https://www.wikidata.org/wiki/Q15409440), [Wikipedia](https://en.wikipedia.org/wiki/Elafibranor?oldid=1378032425) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| elafibranor | parent | 384.49 | C22H24O4S | DrugBank | [9864881](https://pubchem.ncbi.nlm.nih.gov/compound/9864881) | Ooi_2026 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: modelled infusion duration or rate</sub> | [Ooi_2026_nlmixr2lib](drugs/drug_elafibranor/Elafibranor_Ooi2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Ooi QX et al., Population Pharmacokinetics and Pharmac…, CPT: pharmacometrics & syst… (2026) | [10.1002/psp4.70247](https://doi.org/10.1002/psp4.70247) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: modelled infusion duration or rate</sub> | [↳ nlmixr2lib_gft1007](drugs/drug_elafibranor/Elafibranor_Ooi2026_nlmixr2lib_gft1007.md) | — | nonlinear / manual (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [AguiarZdovc_2024_PAGE_ALP](drugs/drug_elafibranor/pd_AguiarZdovc_2024_PAGE_ALP.md) | alkaline phosphatase ← elafibranor and GFT1007 (AUCτ,ss sum) · indirect response — drug inhibits the production of alkaline phosphatase | — | Jurij Aguiar Zdovc et al., Population pharmacokinetic-pharmacodyna…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [AguiarZdovc_2024_PAGE_TBIL](drugs/drug_elafibranor/pd_AguiarZdovc_2024_PAGE_TBIL.md) | total bilirubin ← elafibranor and GFT1007 (AUCτ,ss sum) · indirect response — drug inhibits the production of total bilirubin | — | Jurij Aguiar Zdovc et al., Population pharmacokinetic-pharmacodyna…, PAGE (2024) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=elafibranor).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCC2` inhibitor/substrate, `ABCG2` inhibitor/substrate | DrugBank actor |
| distribution | blood | `ALB` binder | DrugBank actor |
| distribution | blood-brain barrier | `ABCG2` inhibitor/substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor/substrate | DrugBank actor |
| distribution | testis | `ABCG2` inhibitor/substrate | DrugBank actor |
| metabolism | heart | `CYP2J2` substrate | DrugBank actor |
| metabolism | kidney | `UGT2B7` substrate | DrugBank actor |
| metabolism | liver | `CYP2C8` substrate, `CYP3A4` inducer, `UGT1A3` substrate, `UGT1A4` substrate, `UGT1A6` inhibitor, `UGT2B7` substrate | DrugBank actor |
| metabolism | small intestine | `CYP2J2` substrate, `CYP3A4` inducer, `UGT1A6` inhibitor, `UGT2B7` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCC2` inhibitor/substrate | DrugBank actor |
| excretion | liver | `ABCB11` inhibitor, `ABCC2` inhibitor/substrate, `ABCC3` inhibitor, `ABCG2` inhibitor/substrate | DrugBank actor |
| excretion | small intestine | `ABCC3` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: PPARA (target), PPARD (target), PPARG (target), PTGR1 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 06:06 | 0:13 | 2/0/0 | 2/0/0 | 0/0/0 | 8,352/2,032 | einfracz / qwen3.8-27b | 3 | 0/7 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 12 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `AguiarZdovc_2024_PAGE.pdf` | Jurij Aguiar Zdovc et al., Population pharmacokinetic-pharmacodyna…, PAGE (2024) | popPK | 9 |  |  | The paper reports a population PK-PD analysis for elafibranor, but the specific quantitative PK parameters (CL, V) are derived from a previous analysis and are not explicitly listed in the provided evidence, only AUC driver thresholds and PD covariate effects are shown. |

<sub>queue written 2026-12-07 06:05 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | AguiarZdovc_2024_PAGE | relevant | 9 | 4 | The paper reports a population PK-PD analysis for elafibranor, but the specific quantitative PK parameters (CL, V) are derived from a previous analysis and are not explicitly listed in the provided evidence, only AUC driver thresholds and PD covariate effects are shown. |
| popPK | Baandrup_2019 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study assessing liver histopathology and morphometry in a mouse model, containing no pharmacokinetic parameters for elafibranor. |
| PD | Baandrup_2019 | not_relevant | 2 | 1 | The paper is a preclinical study validating biopsy-based histology against stereology in a mouse model; it reports single-dose treatment effects (percent change) but does not provide concentration-effect data, dose-response curves, or numeric PD parameters (Emax, EC50) for elafibranor. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on a new compound (compound 27) where elafibranor is only used as a structural template/comparator, with no PK data reported. |
| PD | Chen_2025 | not_relevant | 0 | 0 | The paper reports in vitro IC50/EC50 values for a newly discovered compound (compound 27), not for elafibranor, and does not provide any in vivo pharmacodynamic or exposure-response analysis for elafibranor. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The paper is a pharmacodynamic and gene expression study in a NASH mouse model and does not report any pharmacokinetic parameters for elafibranor. |
| popPK | Nestor_2022 | irrelevant | 0 | 0 | Elafibranor is used only as a comparator drug in a pharmacodynamic study, and the text explicitly states that its pharmacokinetic parameters were not assessed. |
| PD | Nestor_2022 | not_relevant | 2 | 1 | The paper is a preclinical efficacy study comparing ALT-801 to elafibranor; it reports group-level mean effects and statistical comparisons but does not provide concentration-effect data, PK/PD modeling, or numeric PD parameters (e.g., Emax, EC50) for elafibranor. |
| popPK | Ooi_2026 | relevant | 10 | 2 | The paper is a population PK study of elafibranor, but the specific numeric parameter estimates (CL, V, Q, etc.) are not present in the provided text or supplementary code, which only contains the model structure and covariate definitions. |
| popPK | Tølbøl_2018 | irrelevant | 0 | 0 | The study is a pharmacodynamic evaluation of NASH histopathology and metabolic effects in mice, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for elafibranor. |
| PD | Tølbøl_2018 | not_relevant | 2 | 0 | The study reports qualitative and categorical histological improvements (scores) for a single fixed dose of elafibranor, but does not provide concentration-effect data, multiple dose levels, or numeric PD parameters (e.g., Emax, EC50) required to derive a pharmacodynamic relationship. |
| popPK | VanBeek_2024_PAGE | relevant | 10 | 3 | The paper reports a population PK model for elafibranor with specific half-life values, but the core quantitative parameters (CL, V, ka) are not listed in the provided evidence. |
| popPK | Xu_2024 | irrelevant | 0 | 0 | The paper is a review of flavonoid drugs and does not contain pharmacokinetic data for elafibranor. |
| PD | Xu_2024 | not_relevant | 0 | 0 | The paper is a cheminformatics and clinical development review of flavonoids and does not contain any pharmacodynamic modeling, exposure-response analysis, or numeric PD parameters for elafibranor. |
| PGx | Yu_2026 | not_relevant | 0 | 0 | The paper discusses elafibranor only as a weak CYP3A inducer in the context of drug-drug interactions, not as a substrate affected by pharmacogenomic variants. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Belafibranor%5D&amp;body=Drug%3A%20elafibranor%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_elafibranor%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-04 14:22 UTC</sub>
