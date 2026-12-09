<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;H03A&quot;,&quot;href&quot;:&quot;atc/H03A.md&quot;},{&quot;label&quot;:&quot;levothyroxine sodium&quot;}]"></div>

# levothyroxine sodium

- **generic name:** levothyroxine sodium
- **ATC codes:** `H03AA01`, `H03AA51`
- **DrugBank:** [DB00451](https://go.drugbank.com/drugs/DB00451) · **PubChem:** [CID 5819](https://pubchem.ncbi.nlm.nih.gov/compound/5819)
- **molar mass:** 776.87 g/mol (C15H11I4NO4) — DrugBank
- **groups:** approved, investigational

## About

Levothyroxine is a synthetic thyroid hormone used to treat hypothyroidism, goiter, and thyroid cancer. It is typically taken by mouth, while intravenous administration is used in specific clinical situations. It is a widely prescribed essential medication available in many regions.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q773449](https://www.wikidata.org/wiki/Q773449), [Wikipedia](https://en.wikipedia.org/wiki/Levothyroxine?oldid=1385054209) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| levothyroxine (levothyroxine_sodium, levothyroxine (T4)) | parent | 776.87 | C15H11I4NO4 | DrugBank | [5819](https://pubchem.ncbi.nlm.nih.gov/compound/5819) | Fitch_2025, Inada_1975 |
| liothyronine (T3) | metabolite | 650.964 | C15H12I3NO4 | PubChem | [5920](https://pubchem.ncbi.nlm.nih.gov/compound/5920) | Inada_1975 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [Inada_1975_t4_kinetic_data_three_compartment_analysis_03_per_day](drugs/drug_levothyroxine_sodium/LevothyroxineSodium_Inada1975_t4_kinetic_data_three_compartm.md) | — | parent + metabolite (no model) | 2 | Inada M et al., Estimation of thyroxine and triiodothyr…, The Journal of clinical inv… (1975) | [10.1172/JCI108053](https://doi.org/10.1172/JCI108053) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [↳ t4_kinetic_data_three_compartment_analysis_mcr_liter_day](drugs/drug_levothyroxine_sodium/LevothyroxineSodium_Inada1975_t4_kinetic_data_three_compartm.md) | — | parent + metabolite (no model) | 2 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q77 — no SI value to build from</sub> | [↳ t4_kinetic_data_three_compartment_analysis_t4dr_g_day](drugs/drug_levothyroxine_sodium/LevothyroxineSodium_Inada1975_t4_kinetic_data_three_compartm.md) | — | parent + metabolite (no model) | 2 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [↳ t4_kinetic_data_three_compartment_analysis_v3_liter](drugs/drug_levothyroxine_sodium/LevothyroxineSodium_Inada1975_t4_kinetic_data_three_compartm.md) | — | parent + metabolite (no model) | 2 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [↳ t4_kinetic_data_three_compartment_analysis_v_liter](drugs/drug_levothyroxine_sodium/LevothyroxineSodium_Inada1975_t4_kinetic_data_three_compartm.md) | — | parent + metabolite (no model) | 2 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q22 — no SI value to build from</sub> | [↳ three_compartment_analysis](drugs/drug_levothyroxine_sodium/LevothyroxineSodium_Inada1975_three_compartment_analysis.md) | — | parent + metabolite (no model) | 1 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Fitch_2025_1200_g_xp_8121_sc](drugs/drug_levothyroxine_sodium/LevothyroxineSodium_Fitch2025_1200_g_xp_8121_sc.md) | — | 1-compartment (no model) | 0 | Fitch R et al., Phase 1 Study Evaluating the Pharmacoki…, Clinical and translational… (2025) | [10.1111/cts.70244](https://doi.org/10.1111/cts.70244) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ 1500_g_xp_8121_sc](drugs/drug_levothyroxine_sodium/LevothyroxineSodium_Fitch2025_1500_g_xp_8121_sc.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ 600_g_oral_lt4](drugs/drug_levothyroxine_sodium/LevothyroxineSodium_Fitch2025_600_g_oral_lt4.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ 600_g_xp_8121_sc](drugs/drug_levothyroxine_sodium/LevothyroxineSodium_Fitch2025_600_g_xp_8121_sc.md) | — | 1-compartment (no model) | 0 |  |  |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=levothyroxine_sodium).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | mammary gland | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | small intestine | `ABCB1` inducer, `SLCO1A2` substrate, `SLCO2B1` inhibitor | DrugBank actor |
| absorption | stomach | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| distribution | blood | `ALB` unknown | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inducer, `SLCO1A2` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` inducer | DrugBank actor |
| distribution | testis | `ABCB1` inducer | DrugBank actor |
| metabolism | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP2C8` inhibitor, `SLCO1B1` substrate, `SLCO2B1` inhibitor, `UGT1A1` substrate | DrugBank actor |
| metabolism | small intestine | `UGT1A1` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inducer | DrugBank actor |
| excretion | liver | `ABCB1` inducer | DrugBank actor |

<sub>Actors without a tissue in the table: ITGAV (binder), ITGB3 (binder), SERPINA7 (substrate), SLC16A2 (inhibitor), SLC7A5 (unknown), SLCO1C1 (substrate), SLCO4A1 (substrate), THRA (target), THRB (target), TTR (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 09:55 | 4:18 | 6/4/0 | 0/0/0 | 0/0/0 | 257,339/20,387 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 15 matched, 15 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 10  ·  extracted 0  ·  needs review 6  ·  rejected 4  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kaiserman_1995.pdf` | Kaiserman I et al., Kinetics of the pituitary-thyroid axis…, Hormone research (1995) | popPK | 7 | [10.1159/000184631](https://doi.org/10.1159/000184631) | [8582716](https://pubmed.ncbi.nlm.nih.gov/8582716) | The study applies a one-compartment model to T4 data and mentions calculated kinetic constants (absorption, degradation, MCR), but the specific numeric values are not explicitly listed in the provided text. |

<sub>queue written 2026-10-07 09:51 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Eckel_1979 | irrelevant | 0 | 0 | The study investigates the cellular uptake kinetics of L-tri-iodothyronine (T3) in isolated rat liver cells, which is a different drug than levothyroxine (T4). |
| popPK | Jacobs_1997 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for propranolol, not levothyroxine (which was only used to induce hyperthyroidism). |
| popPK | Kaiserman_1995 | relevant | 7 | 3 | The study applies a one-compartment model to T4 data and mentions calculated kinetic constants (absorption, degradation, MCR), but the specific numeric values are not explicitly listed in the provided text. |
| popPK | Ozdemirci_2001 | irrelevant | 0 | 0 | The study is an in-vitro/mechanistic investigation of smooth muscle reactivity, not a pharmacokinetic study, and reports no disposition parameters for L-thyroxine. |
| popPK | Pennock_1992 | irrelevant | 1 | 0 | The study focuses on the pharmacological (inotropic) effects of a thyroid hormone analog (DITPA) compared to L-thyroxine, and does not report quantitative pharmacokinetic parameters (CL, V, Ka, etc.) for levothyroxine. |
| popPK | Pennock_1994 | irrelevant | 0 | 0 | This is a pharmacodynamic study investigating the cardiac effects of a thyroid hormone analog and T4, with no pharmacokinetic parameter estimation. |
| popPK | Pilhatsch_2018 | irrelevant | 0 | 0 | The study investigates cardiovascular tolerability in a clinical setting and does not report any quantitative pharmacokinetic parameters (CL, V, etc.) for levothyroxine. |
| popPK | Reddy_1999 | irrelevant | 0 | 0 | The study is a mechanistic investigation of calcium channels in rat portal vein tissue using L-thyroxine to induce hyperthyroidism, not a pharmacokinetic study of levothyroxine sodium. |
| popPK | Safran_1993 | irrelevant | 0 | 0 | The study investigates the structural requirements for enzyme internalization in glial cells (in vitro/mechanistic) and does not report pharmacokinetic parameters for levothyroxine. |
| popPK | Suga_1991 | irrelevant | 0 | 0 | This is a cardiovascular physiology study in dogs examining oxygen consumption and mechanical energy, not a pharmacokinetic study of levothyroxine sodium. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The paper is a toxicology study in zebrafish examining the effects of PFECAs on thyroid hormone levels and development, not a pharmacokinetic study of levothyroxine sodium. |
| popPK | Yazici_2004 | irrelevant | 0 | 0 | The paper is a clinical study on cardiac function (echocardiography) in subclinical hypothyroidism and does not report any pharmacokinetic parameters for levothyroxine. |
| popPK | de_1978 | irrelevant | 0 | 0 | The paper is an in vivo physiological study of acetylcholinesterase and thyroid hormone interactions in rats, containing no pharmacokinetic parameters or quantitative PK modeling for levothyroxine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blevothyroxine_sodium%5D&amp;body=Drug%3A%20levothyroxine_sodium%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_levothyroxine_sodium%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 09:51 UTC</sub>
