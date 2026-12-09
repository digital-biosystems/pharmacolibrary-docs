<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;M01A&quot;,&quot;href&quot;:&quot;atc/M01A.md&quot;},{&quot;label&quot;:&quot;flurbiprofen&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Flurbiprofen_Aarons1991_reference&quot;,&quot;label&quot;:&quot;Aarons_1991_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_flurbiprofen/Flurbiprofen_Aarons1991_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# flurbiprofen

- **generic name:** flurbiprofen
- **ATC codes:** `M01AE09`, `M02AA19`, `R02AX01`, `S01BC04`
- **DrugBank:** [DB00712](https://go.drugbank.com/drugs/DB00712) · **PubChem:** [CID 3394](https://pubchem.ncbi.nlm.nih.gov/compound/3394)
- **molar mass:** 244.2609 g/mol (C15H13FO2) — DrugBank
- **groups:** approved, investigational

## About

Flurbiprofen is a nonsteroidal anti-inflammatory drug of the propionic acid derivative class used to treat osteoarthritis, rheumatoid arthritis, inflammation, and certain eye conditions. It is administered orally, ophthalmically, or topically, with good oral absorption from tablets and capsules. It is widely used and approved for medical use in various regions.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q419890](https://www.wikidata.org/wiki/Q419890), [Wikipedia](https://en.wikipedia.org/wiki/Flurbiprofen?oldid=1373669934) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| flurbiprofen | parent | 244.261 | C15H13FO2 | DrugBank | [3394](https://pubchem.ncbi.nlm.nih.gov/compound/3394) | Aarons_1991, Kumpulainen_2010_2, Loisios-Konstantinidis_2020_2, Oelkers_1997_2, Wang_2010, Yao_2025, Zhang_2018 |
| flurbiprofen axetil | metabolite | 330.355 | C19H19FO4 | PubChem | [3395](https://pubchem.ncbi.nlm.nih.gov/compound/3395) | Wang_2010, Zhang_2018 |
| flurbiprofen enantiomers | metabolite | 244.265 | C15H13FO2 | PubChem | [72099](https://pubchem.ncbi.nlm.nih.gov/compound/72099) | Oelkers_1997_2 |

## Start here

> **Aarons_1991_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> rheumatoid arthritis patients. [Run it in the simulator](drugs/drug_flurbiprofen/Flurbiprofen_Aarons1991_reference.md?tab=Simulation) · [record](drugs/drug_flurbiprofen/Flurbiprofen_Aarons1991_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: cross_check_disputed</sub> | [Aarons_1991_reference](drugs/drug_flurbiprofen/Flurbiprofen_Aarons1991_reference.md) | ▶ model + simulator | 1-compartment, IV | 3 | Aarons L, The kinetics of flurbiprofen in synovia…, Journal of pharmacokinetics… (1991) | [10.1007/BF03036250](https://doi.org/10.1007/BF03036250) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot2, csf</sub> | [Kumpulainen_2010_2_nlmixr2lib](drugs/drug_flurbiprofen/Flurbiprofen_Kumpulainen2010v2_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Kumpulainen E et al., Plasma and cerebrospinal fluid pharmaco…, British journal of clinical… (2010) | [10.1111/j.1365-2125.2010.03720.x](https://doi.org/10.1111/j.1365-2125.2010.03720.x) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ reference](drugs/drug_flurbiprofen/Flurbiprofen_Kumpulainen2010v2_reference.md) | — | parent + metabolite (no model) | 7 (+5 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q1, Q3, Q27 — no SI value to build…</sub> | [Loisios-Konstantinidis_2020_2_reference](drugs/drug_flurbiprofen/Flurbiprofen_LoisiosKonstantinidis2020v2_reference.md) | — | 1-compartment (no model) | 8 (+15 cov.) | Loisios-Konstantinidis I et al., Physiologically Based Pharmacokinetic/P…, Pharmaceutics (2020) | [10.3390/pharmaceutics12111049](https://doi.org/10.3390/pharmaceutics12111049) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: Cl, Vd</sub> | [Yao_2025_reference](drugs/drug_flurbiprofen/Flurbiprofen_Yao2025_reference.md) | held back | 2-compartment, IV | 5 | Yao H et al., Exploring the Population Pharmacokineti…, Drug design, development an… (2025) | [10.2147/DDDT.S542722](https://doi.org/10.2147/DDDT.S542722) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states effect</sub> | [Zhang_2018_nlmixr2lib](drugs/drug_flurbiprofen/Flurbiprofen_Zhang2018_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Zhang J et al., Population pharmacokinetic modeling of…, Journal of pain research (2018) | [10.2147/JPR.S176475](https://doi.org/10.2147/JPR.S176475) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ reference](drugs/drug_flurbiprofen/Flurbiprofen_Zhang2018_reference.md) | — | 1-compartment (no model) | 3 |  |  |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Knihinicki_1990_reference](drugs/drug_flurbiprofen/Flurbiprofen_Knihinicki1990_reference.md) | — | general linear (no model) | 0 | Knihinicki RD et al., Stereoselective disposition of ibuprofe…, Chirality (1990) | [10.1002/chir.530020303](https://doi.org/10.1002/chir.530020303) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Oelkers_1997_2_reference](drugs/drug_flurbiprofen/Flurbiprofen_Oelkers1997v2_reference.md) | — | general linear (no model) | 2 | Oelkers R et al., Disposition and effects of flurbiprofen…, British journal of clinical… (1997) | [10.1046/j.1365-2125.1997.05333.x](https://doi.org/10.1046/j.1365-2125.1997.05333.x) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Wang_2010_reference](drugs/drug_flurbiprofen/Flurbiprofen_Wang2010_reference.md) | — | 2-compartment (no model) | 8 | Wang CL et al., [Population pharmacokinetic modeling of…, Yao xue xue bao = Acta phar… (2010) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Loisios-Konstantinidis_2020_2_Pain_rating_score](drugs/drug_flurbiprofen/pd_Loisios_Konstantinidis_2020_2_Pain_rating_score.md) | Pain rating score ← flurbiprofen · delayed effect through an effect compartment | — | Loisios-Konstantinidis I et al., Physiologically Based Pharmacokinetic/P…, Pharmaceutics (2020) | [10.3390/pharmaceutics12111049](https://doi.org/10.3390/pharmaceutics12111049) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Loisios-Konstantinidis_2020_2_TPEP](drugs/drug_flurbiprofen/pd_Loisios_Konstantinidis_2020_2_TPEP.md) | Evoked Potentials ← flurbiprofen · delayed effect through an effect compartment | — | Loisios-Konstantinidis I et al., Physiologically Based Pharmacokinetic/P…, Pharmaceutics (2020) | [10.3390/pharmaceutics12111049](https://doi.org/10.3390/pharmaceutics12111049) |
| <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Neale_2019_BLT_Screen](drugs/drug_flurbiprofen/pd_Neale_2019_BLT_Screen.md) | Bacterial Luminescence Toxicity Screen (BLT-Screen) biomarker turnover ← flurbiprofen | — | Neale PA et al., Evaluating the enantiospecific differen…, The Science of the total en… (2019) | [10.1016/j.scitotenv.2019.133659](https://doi.org/10.1016/j.scitotenv.2019.133659) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Oelkers_1997_2_TXB_2](drugs/drug_flurbiprofen/pd_Oelkers_1997_2_TXB_2.md) | TXB 2 ← S-flurbiprofen · direct sigmoid Emax (Hill) effect | — | Oelkers R et al., Disposition and effects of flurbiprofen…, British journal of clinical… (1997) | [10.1046/j.1365-2125.1997.05333.x](https://doi.org/10.1046/j.1365-2125.1997.05333.x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.20).">human + animal</span> | [Tanaka_2016_DA_PA_ratio](drugs/drug_flurbiprofen/pd_Tanaka_2016_DA_PA_ratio.md) | DA/pulmonary artery (PA) inner diameter ratio ← flurbiprofen · direct Emax (saturable) effect | — | Tanaka S et al., Prediction of fetal ductus arteriosus c…, International journal of cl… (2016) | [10.5414/CP202532](https://doi.org/10.5414/CP202532) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Neale_2019_EROD](drugs/drug_flurbiprofen/pd_Neale_2019_EROD.md) | Ethoxyresorufin-O-deethylase (EROD) activity biomarker turnover ← flurbiprofen | — | Neale PA et al., Evaluating the enantiospecific differen…, The Science of the total en… (2019) | [10.1016/j.scitotenv.2019.133659](https://doi.org/10.1016/j.scitotenv.2019.133659) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Neale_2019_PSII](drugs/drug_flurbiprofen/pd_Neale_2019_PSII.md) | Photosystem II (PSII) inhibition biomarker turnover ← flurbiprofen | — | Neale PA et al., Evaluating the enantiospecific differen…, The Science of the total en… (2019) | [10.1016/j.scitotenv.2019.133659](https://doi.org/10.1016/j.scitotenv.2019.133659) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=flurbiprofen).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` other/unknown | DrugBank actor |
| metabolism | kidney | `UGT1A9` substrate, `UGT2B7` substrate | DrugBank actor |
| metabolism | liver | `CYP2C9` substrate, `UGT1A1` inhibitor/substrate, `UGT1A3` substrate, `UGT1A9` substrate, `UGT2B7` substrate | DrugBank actor |
| metabolism | small intestine | `UGT1A1` inhibitor/substrate, `UGT2B7` substrate | DrugBank actor |
| excretion | kidney | `ABCC4` inhibitor, `SLC22A6` inhibitor | DrugBank actor |
| excretion | liver | `ABCC4` inhibitor | DrugBank actor |
| excretion | mammary gland | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: PTGS1 (inhibitor), PTGS2 (inhibitor), UGT2B4 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 04:22 | 0:01 | 5/5/0 | 7/0/0 | 0/0/0 | 1,209/87 | einfracz / qwen3.8-27b | 23 | 3/6 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 36 matched, 20 returned
- **screened:** 8  ·  **relevant:** 8
- **records:** 10  ·  extracted 0  ·  needs review 5  ·  rejected 5  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Välitalo_2009_PAGE.pdf` | P Välitalo et al., CSF and Plasma Pharmacokinetics of Flur…, PAGE (2009) | popPK | 9 |  |  | The study models flurbiprofen PK in children using NONMEM and reports specific parameter values (uptake factor, unbound fraction, bioavailability) in the text, but central disposition parameters like CL and V are not explicitly listed with numeric values in the provided evidence. |

<sub>queue written 2026-12-08 04:22 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Jung_2018_PAGE | irrelevant | 4 | 0 | The paper uses flurbiprofen as a model drug for PBPK simulation to evaluate nanocarrier release techniques, but no original quantitative population PK parameter values (CL, V, ka, etc.) for flurbiprofen are reported in the evidence. |
| popPK | Ma_2020 | irrelevant | 0 | 0 | The study investigates the effect of flurbiprofen axetil on the EC50 of propofol (pharmacodynamics) and does not report any pharmacokinetic parameters (CL, V, etc.) for flurbiprofen. |
| popPK | Menzel-Soglowek_1992 | irrelevant | 4 | 1 | The study focuses on chiral inversion and reports fraction inverted (Fi) values, but the specific quantitative PK parameters (CL, V, Q) mentioned as being evaluated with a two-compartment model are not provided in the evidence. |
| popPK | Neale_2019 | irrelevant | 0 | 0 | This is an ecotoxicology study measuring effect concentrations (EC50, EC10) in bacteria, algae, and fish cells, not a pharmacokinetic study of flurbiprofen. |
| popPK | Ozbey_2024_PAGE | irrelevant | 2 | 0 | Flurbiprofen is one of seven drugs in a "cocktail" study used for PBPK validation, and the text does not provide specific quantitative PK parameter values (CL, V, ka) for flurbiprofen. |
| popPK | Pignatello_2008 | irrelevant | 3 | 0 | The study focuses on flurbiprofen prodrugs and qualitative brain accumulation kinetics without reporting quantitative population PK parameters (CL, V, Q) for the parent drug. |
| popPK | Suenderhauf_2018_PAGE | irrelevant | 1 | 0 | Flurbiprofen is used as a CYP2C9 phenotyping probe drug, and no specific PK parameters (CL, V, t1/2) or concentration-time data are reported for it in the text. |
| PGx | Suenderhauf_2018_PAGE | not_relevant | 2 | 0 | The paper uses flurbiprofen as a CYP2C9 probe drug to validate a phenotyping capsule in a small sample of healthy volunteers, but it does not report a specific genotype-based effect on PK parameters or fitted effect sizes. |
| popPK | Suri_1997 | relevant | 10 | 0 | The study reports quantitative PK parameters for flurbiprofen enantiomers, but the specific numeric values are not included in the provided abstract or evidence snippet. |
| popPK | Tanaka_2016 | relevant | 8 | 2 | The study is a PK/PD modeling analysis for flurbiprofen, but specific quantitative parameter values (CL, V, etc.) are derived from literature sources and are not explicitly listed in the provided evidence text. |
| popPK | VandeKreeke_2024_PAGE | irrelevant | 1 | 0 | The study is a PBPK simulation of CYP450 probe drugs where flurbiprofen is a comparator, and no original experimental PK parameter values (CL, V, ka) are reported in the text. |
| popPK | Välitalo_2009_PAGE | relevant | 9 | 4 | The study models flurbiprofen PK in children using NONMEM and reports specific parameter values (uptake factor, unbound fraction, bioavailability) in the text, but central disposition parameters like CL and V are not explicitly listed with numeric values in the provided evidence. |
| popPK | Wagner_1991 | irrelevant | 5 | 0 | The paper is a methodological study that applies a new estimation technique to flurbiprofen data, but the specific quantitative parameter values are not present in the provided evidence (abstract only). |
| popPK | Wright_1997 | irrelevant | 0 | 0 | The study focuses on the toxicokinetics of indomethacin in rats, with flurbiprofen mentioned only as a comparator for previous observations. |
| popPK | Zhou_2024 | relevant | 7 | 1 | The study is a population pharmacokinetic study of flurbiprofen in humans, but the specific quantitative parameter values are not listed in the provided text or tables. |
| popPK | de_2022 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro/in vivo pharmacological activity of novel pyrazolamide compounds, with flurbiprofen mentioned only as a structural precursor or comparator, and no pharmacokinetic parameters for flurbiprofen itself are reported. |
| popPK | unknown_2019 | relevant | 9 | 0 | The paper describes a population PK study for flurbiprofen, but this specific text is an Expression of Concern containing no numeric parameter values. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bflurbiprofen%5D&amp;body=Drug%3A%20flurbiprofen%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_flurbiprofen%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 14:38 UTC</sub>
