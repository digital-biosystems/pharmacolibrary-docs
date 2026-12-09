<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B05X&quot;,&quot;href&quot;:&quot;atc/B05X.md&quot;},{&quot;label&quot;:&quot;arginine hydrochloride&quot;}]"></div>

# arginine hydrochloride

- **generic name:** arginine hydrochloride
- **ATC codes:** `B05XB01`
- **DrugBank:** [DB00125](https://go.drugbank.com/drugs/DB00125) · **PubChem:** [CID 6322](https://pubchem.ncbi.nlm.nih.gov/compound/6322)
- **molar mass:** 174.201 g/mol (C6H14N4O2) — DrugBank
- **groups:** approved, investigational, nutraceutical

## About

Arginine hydrochloride is an intravenous solution additive used to treat blood and blood-forming organ disorders. It is given intravenously or orally. It is used as a nutraceutical and approved therapeutic.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q173670](https://www.wikidata.org/wiki/Q173670), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| arginine (arginine_hydrochloride, L-arginine) | parent | 174.201 | C6H14N4O2 | DrugBank | [6322](https://pubchem.ncbi.nlm.nih.gov/compound/6322) | Wang_2018, Yeo_2013 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Wang_2018_reference](drugs/drug_arginine_hydrochloride/ArginineHydrochloride_Wang2018_reference.md) | — | 1-compartment (no model) | 1 | Wang J et al., Population pharmacokinetics of arginine…, Xenobiotica; the fate of fo… (2018) | [10.1080/00498254.2017.1370745](https://doi.org/10.1080/00498254.2017.1370745) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: Cl, Vd</sub> | [Yeo_2013_moderately_severemalaria_ref_15](drugs/drug_arginine_hydrochloride/ArginineHydrochloride_Yeo2013_moderately_severemalaria_ref_1.md) | held back | 2-compartment, IV | 4 | Yeo TW et al., A randomized pilot study of L-arginine…, PloS one (2013) | [10.1371/journal.pone.0069587](https://doi.org/10.1371/journal.pone.0069587) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: Cl, Vd</sub> | [↳ severemalaria](drugs/drug_arginine_hydrochloride/ArginineHydrochloride_Yeo2013_severemalaria.md) | held back | 2-compartment, IV | 4 |  |  |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=arginine_hydrochloride).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC22A4` inhibitor, `SLC22A5` inhibitor | DrugBank actor |
| distribution | skeletal muscle | `SLC22A5` inhibitor | DrugBank actor |
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `SLC22A4` inhibitor, `SLC22A5` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ARG2 (unknown), ASL (unknown), ASS1 (unknown), AZIN2 (unknown), NOS2 (unknown), NOS3 (unknown), SLC16A10 (inhibitor), SLC7A1 (unknown), SLC7A3 (unknown), SLC7A4 (unknown), TK1 (modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-06 00:23 | 11:33 | 3/0/0 | 0/0/0 | 0/0/0 | 205,468/29,537 | ollama / qwen3.8:27b-mtp-q8_0 | 9 | 0/11 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 20 matched, 18 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 3  ·  extracted 0  ·  needs review 3  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wang_2018.pdf` | Wang J et al., Population pharmacokinetics of arginine…, Xenobiotica; the fate of fo… (2018) | popPK | 10 | [10.1080/00498254.2017.1370745](https://doi.org/10.1080/00498254.2017.1370745) | [28925806](https://pubmed.ncbi.nlm.nih.gov/28925806) | The study reports quantitative population PK parameters (CL, Q, V1, V2) for arginine, which is the active moiety of arginine hydrochloride, in healthy volunteers. |
| `Avogaro_2003.pdf` | Avogaro A et al., L-arginine-nitric oxide kinetics in nor…, Diabetes (2003) | popPK | 9 | [10.2337/diabetes.52.3.795](https://doi.org/10.2337/diabetes.52.3.795) | [12606522](https://pubmed.ncbi.nlm.nih.gov/12606522) | The study reports compartmental and noncompartmental PK parameters for L-arginine in humans, but the specific numeric values are not present in the provided abstract text. |

<sub>queue written 2026-10-06 00:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Amantana_2007 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a cell-penetrating peptide-morpholino oligomer conjugate, not arginine hydrochloride, which is only mentioned as a supplement for toxicity assessment. |
| popPK | Avogaro_2003 | relevant | 9 | 2 | The study reports compartmental and noncompartmental PK parameters for L-arginine in humans, but the specific numeric values are not present in the provided abstract text. |
| popPK | Avontuur_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of L-NAME and its metabolite L-NOARG, not arginine_hydrochloride. |
| popPK | Awan_2024 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of HIV-1 broadly neutralizing monoclonal antibodies (10E8VLS and VRC07-523LS), not arginine_hydrochloride. |
| PD | Awan_2024 | not_relevant | 0 | 0 | The paper reports PK and safety data for HIV-1 monoclonal antibodies (10E8VLS and VRC07-523LS), not arginine hydrochloride, and does not provide a pharmacodynamic exposure-response model for the queried drug. |
| popPK | Barr_2007 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for citrulline, not arginine_hydrochloride. |
| popPK | Beardwell_1975 | irrelevant | 0 | 0 | The study measures arginine-vasopressin (AVP), not arginine hydrochloride, and reports PK parameters for AVP only. |
| popPK | Cruz_2025 | irrelevant | 0 | 0 | The paper is a review on formulation development for protein biotherapeutics and does not contain pharmacokinetic data for arginine_hydrochloride. |
| PD | Cruz_2025 | not_relevant | 0 | 0 | The paper is a review on formulation development and viscosity mitigation for biotherapeutics; it does not report pharmacodynamic or exposure-response data for arginine hydrochloride. |
| popPK | Ferl_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the radiotracer 64Cu-DOTA-RGD in mice, not the drug arginine_hydrochloride. |
| popPK | Fike_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for L-citrulline, not arginine_hydrochloride. |
| popPK | Gaudinski_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the monoclonal antibody VRC01LS, not for arginine_hydrochloride (which is only mentioned as a formulation buffer component). |
| PD | Gaudinski_2018 | not_relevant | 0 | 0 | The paper reports pharmacokinetics and neutralization activity for VRC01LS, not arginine hydrochloride. |
| popPK | Ghosh_2026 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of pegzilarginase (an enzyme therapy), not arginine_hydrochloride, which is the substrate/metabolite being measured. |
| popPK | Gonce_1990 | irrelevant | 0 | 0 | The study is a nutritional/immunological efficacy trial in guinea pigs reporting survival and nitrogen balance, not a pharmacokinetic study with disposition parameters. |
| PD | Gonce_1990 | not_relevant | 3 | 2 | The paper reports a qualitative dose-response trend for amino acid levels and survival outcomes across dietary groups, but it does not provide numeric PD parameters (e.g., EC50, Emax) or a fitted concentration-effect curve for arginine hydrochloride. |
| popPK | Green_1994 | irrelevant | 0 | 0 | The study investigates atrial natriuretic peptide (ANP) in cultured human cells and does not involve arginine_hydrochloride. |
| popPK | Lambert_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the radiopharmaceutical 177Lu-Dotatate, not for arginine_hydrochloride, which is only a co-administered amino acid component. |
| popPK | Longo_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of glycerol phenylbutyrate (GPB) and its metabolites, not arginine hydrochloride. |
| PD | Longo_2021 | not_relevant | 0 | 0 | The paper reports PK parameters (clearance) and clinical outcomes (ammonia levels) for glycerol phenylbutyrate, but does not report a pharmacodynamic model or exposure-response relationship for arginine hydrochloride. |
| popPK | Modi_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of TP-9201 (a GPIIbIIIa antagonist), not arginine_hydrochloride. |
| popPK | Modi_1996 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of TP-9201 (an RGD peptide), not arginine_hydrochloride. |
| popPK | Nilsson_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of terlipressin (TGLVP), not arginine_hydrochloride. |
| popPK | Niu_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of losartan potassium, not arginine_hydrochloride. |
| popPK | Preijers_2021 | irrelevant | 0 | 0 | The paper is a review of population pharmacokinetics for clotting factors (FVIII, FIX) and desmopressin, not arginine hydrochloride. |
| popPK | Soria-Chacartegui_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tramadol, not arginine_hydrochloride (which is only present as the salt form of the co-administered ibuprofen). |
| popPK | Vertiz-Hernandez_2007 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of phenacetin, with L-arginine serving only as a co-administered agent to test its effect on hepatic blood flow, not as the subject drug for PK parameter extraction. |
| popPK | Yeo_2008 | irrelevant | 2 | 0 | The study is a safety and hemodynamic assessment of L-arginine infusion that does not report quantitative pharmacokinetic parameters (e.g., clearance, volume, half-life) for the drug. |
| PD | Yeo_2013 | not_relevant | 2 | 1 | The paper reports population PK parameters and qualitative safety/efficacy outcomes (no significant change in RH-PAT or lactate), but does not provide a quantitative exposure-response or dose-response model with numeric PD parameters (e.g., Emax, EC50). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Barginine_hydrochloride%5D&amp;body=Drug%3A%20arginine_hydrochloride%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_arginine_hydrochloride%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-06 00:13 UTC</sub>
