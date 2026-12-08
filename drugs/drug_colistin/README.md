<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A07A&quot;,&quot;href&quot;:&quot;atc/A07A.md&quot;},{&quot;label&quot;:&quot;colistin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Colistin_Ma2026_reference&quot;,&quot;label&quot;:&quot;Ma_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_colistin/Colistin_Ma2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Yin_2019_PAGE_viable_bacteria&quot;,&quot;label&quot;:&quot;Yin_2019_PAGE \u00b7 viable bacteria&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_colistin/pd_Yin_2019_PAGE_viable_bacteria.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Pham_2021_PAGE_kon&quot;,&quot;label&quot;:&quot;Pham_2021_PAGE \u00b7 kon&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_colistin/pd_Pham_2021_PAGE_kon.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# colistin

- **generic name:** colistin
- **ATC codes:** `A07AA10`, `J01XB01`
- **DrugBank:** [DB00803](https://go.drugbank.com/drugs/DB00803) · **PubChem:** [CID 131704173](https://pubchem.ncbi.nlm.nih.gov/compound/131704173)
- **groups:** approved, investigational

## About

Colistin is a polymyxin antibiotic used to treat serious, multidrug-resistant Gram-negative infections, including pneumonia. It is given by injection into a vein or muscle, or by inhalation for lung infections; the sulfate form is taken by mouth or applied to the skin. Blood levels are measured in selected patients to guide the correct dose. It is widely used as a last-resort treatment and is available as a generic medication globally.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q418946](https://www.wikidata.org/wiki/Q418946), [Wikipedia](https://en.wikipedia.org/wiki/Colistin?oldid=1385621363) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the Pharmacolibrary list of drugs whose blood levels are measured; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| colistin | parent | 1155.45 | C52H98N16O13 | PubChem | [131704173](https://pubchem.ncbi.nlm.nih.gov/compound/131704173) | Ma_2026, Xie_2022, Yu_2022 |
| colistin sulfate | metabolite | 1253.53 | C52H100N16O17S | PubChem | [91885449](https://pubchem.ncbi.nlm.nih.gov/compound/91885449) | Ma_2026, Xie_2022, Yu_2022 |

## Start here

> **Ma_2026_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> critically ill patients with CRO infections. [Run it in the simulator](drugs/drug_colistin/Colistin_Ma2026_reference.md?tab=Simulation) · [record](drugs/drug_colistin/Colistin_Ma2026_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: cross_check_disputed</sub> | [Ma_2026_reference](drugs/drug_colistin/Colistin_Ma2026_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Ma Y et al., Optimizing Colistin Sulfate Dosing in S…, Drug design, development an… (2026) | [10.2147/DDDT.S600942](https://doi.org/10.2147/DDDT.S600942) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C2_reference failed (ratio None)</sub> | [Yu_2022_reference](drugs/drug_colistin/Colistin_Yu2022_reference.md) | — | 1-compartment (no model) | 1 (+1 cov.) | Yu XB et al., Population Pharmacokinetics of Colistin…, Frontiers in pharmacology (2022) | [10.3389/fphar.2022.915958](https://doi.org/10.3389/fphar.2022.915958) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Boonyasiri_2025_reference](drugs/drug_colistin/Colistin_Boonyasiri2025_reference.md) | — | 1-compartment (no model) | 0 | Boonyasiri A et al., Disposition of colistin in critically-i…, Clinical microbiology and i… (2025) | [10.1016/j.cmi.2025.05.021](https://doi.org/10.1016/j.cmi.2025.05.021) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Xie_2022_reference](drugs/drug_colistin/Colistin_Xie2022_reference.md) | — | 2-compartment (no model) | 3 | Xie YL et al., Population pharmacokinetics of intraven…, Frontiers in pharmacology (2022) | [10.3389/fphar.2022.967412](https://doi.org/10.3389/fphar.2022.967412) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Arun_2026_PAGE_bacterial_growth](drugs/drug_colistin/pd_Arun_2026_PAGE_bacterial_growth.md) | bacterial growth ← colistin · disease-progression model | — | Bhavatharini Arun et al., Model-based approach to optimizing anti…, PAGE (2026) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from keyword rules on the title and abstract — no LLM answer yet).">human + animal</span> | [Khan_2013_ACoP_antibacterial_efficacy](drugs/drug_colistin/pd_Khan_2013_ACoP_antibacterial_efficacy.md) | antibacterial efficacy ← colistin · disease-progression model | — | David Khan et al., PK/PD Index Versus Mechanism-Based PKPD… (2013) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Ly_2013_ACoP_colistin_target_site_occupancy](drugs/drug_colistin/pd_Ly_2013_ACoP_colistin_target_site_occupancy.md) | colistin target site occupancy ← colistin · target-mediated drug disposition | — | Neang S Ly et al., A New Mechanism-based PK/PD Model for A… (2013) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from keyword rules on the title and abstract — no LLM answer yet).">in vitro</span> | [Pham_2021_PAGE_CFU](drugs/drug_colistin/pd_Pham_2021_PAGE_CFU.md) | total CFU ← colistin · inhibition effect | — | A.D. Pham et al., Modelling rate and extent of resistance…, PAGE (2021) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from keyword rules on the title and abstract — no LLM answer yet).">in vitro</span> | [Pham_2021_PAGE_CFUPAP](drugs/drug_colistin/pd_Pham_2021_PAGE_CFUPAP.md) | fraction of bacteria surviving on PAP plates ← colistin · direct Emax (saturable) effect | — | A.D. Pham et al., Modelling rate and extent of resistance…, PAGE (2021) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Pham_2023_PAGE_2_CFU](drugs/drug_colistin/pd_Pham_2023_PAGE_2_CFU.md) | Colony forming units (CFUs) ← colistin · disease-progression model | — | A.D. Pham et al., Modelling rate and extent of resistance…, PAGE (2023) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Pham_2023_PAGE_2_fractionpap_arm_1](drugs/drug_colistin/pd_Pham_2023_PAGE_2_fractionpap_arm_1.md) | fraction of bacteria that could survive at specific concentrations of colistin plates ← colistin · direct Emax (saturable) effect | — | A.D. Pham et al., Modelling rate and extent of resistance…, PAGE (2023) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Pham_2023_PAGE_2_fractionpap_arm_2](drugs/drug_colistin/pd_Pham_2023_PAGE_2_fractionpap_arm_2.md) | fraction of bacteria that could survive at specific concentrations of colistin plates ← colistin · direct Emax (saturable) effect | — | A.D. Pham et al., Modelling rate and extent of resistance…, PAGE (2023) | — |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Yin_2019_PAGE_viable_bacteria](drugs/drug_colistin/pd_Yin_2019_PAGE_viable_bacteria.md) | viable bacteria ← colistin · direct linear effect | ▶ model + simulator | J. Yin et al., Pharmacokinetic-pharmacodynamic modelin…, PAGE (2019) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhao_2019_PAGE_CFU_mL](drugs/drug_colistin/pd_Zhao_2019_PAGE_CFU_mL.md) | bacterial counts ← colistin · disease-progression model | — | Chenyan Zhao et al., Colistin to overcome resistance to cipr…, PAGE (2019) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from keyword rules on the title and abstract — no LLM answer yet).">in vitro</span> | [Pham_2021_PAGE_kon](drugs/drug_colistin/pd_Pham_2021_PAGE_kon.md) | rate of resistance development ← colistin · direct sigmoid Emax (Hill) effect | ▶ model + simulator | A.D. Pham et al., Modelling rate and extent of resistance…, PAGE (2021) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Rognås_2019_PAGE_SOFA](drugs/drug_colistin/pd_Rogn_s_2019_PAGE_SOFA.md) | SOFA score ← colistin · categorical (graded) response model | — | Viktor Rognås et al., Bounded Integer approach to model time-…, PAGE (2019) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Rognås_2021_PAGE_SCr](drugs/drug_colistin/pd_Rogn_s_2021_PAGE_SCr.md) | serum creatinine ← colistin · indirect response — drug inhibits the loss of serum creatinine | model (no simulator) | Viktor Rognås et al., Turn-over model characterizing effect o…, PAGE (2021) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 19:24 | 0:01 | 2/2/0 | 13/0/0 | 0/0/0 | 3,980/109 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 142 matched, 20 returned
- **screened:** 4  ·  **relevant:** 4
- **records:** 4  ·  extracted 0  ·  needs review 2  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Arun_2026_PAGE | irrelevant | 2 | 1 | The study is a mechanistic PBPK modeling exercise using in vitro permeability data and literature values, not a population-PK study reporting original quantitative disposition parameters (CL, V) for colistin in a defined cohort. |
| popPK | Bouchene_2013_ACoP | relevant | 10 | 1 | The paper describes a WBPBPK model for colistin, but the quantitative parameter estimates are stated to be in Table 1, which is not included in the provided evidence. |
| popPK | Gontijo_2021 | irrelevant | 2 | 0 | The paper describes an optimal control method for dosage selection using a PK model but does not report specific quantitative PK parameter values (CL, V, etc.) for colistin in the provided evidence. |
| popPK | Khan_2013_ACoP | irrelevant | 3 | 1 | This is a simulation study using literature-based PK parameters to evaluate PK/PD indices, not a primary study reporting new quantitative disposition parameters for colistin. |
| popPK | Kim_2019_PAGE_2 | irrelevant | 1 | 0 | The paper describes a Bayesian simulation study using prior models, but no actual quantitative PK parameter values (CL, V, etc.) are reported in the provided text. |
| popPK | Kristoffersson_2013_ACoP | irrelevant | 1 | 0 | The paper is a methodological study on optimal design (OD) for colistin PK but does not report the numeric population PK parameter values (CL, V, etc.) themselves, which are cited from a previous study [3]; Table 1 contains design metrics (SD, RMSE) rather than the drug's disposition parameters. |
| popPK | Kristoffersson_2016_PAGE | irrelevant | 4 | 0 | This is a conference poster regarding sampling design and interim precision analysis that does not report specific quantitative PK parameter values (e.g., population CL, V) for colistin. |
| popPK | Lee_2013 | relevant | 10 | 2 | The study is a population PK analysis of colistin in humans, but the specific numeric parameter values (CL, V, etc.) are not listed in the provided text, only the half-life is mentioned. |
| popPK | Ly_2014_ACoP | irrelevant | 1 | 0 | This is a PK/PD simulation study that cites previous PK models for dosing but does not report original quantitative disposition parameter values (CL, V, Q, ka) for colistin in the provided evidence. |
| popPK | Pham_2023_PAGE_2 | irrelevant | 0 | 0 | The study focuses on in vitro pharmacodynamics and resistance modeling, not the population pharmacokinetic parameters (CL, V, etc.) of colistin in a biological subject. |
| popPK | PillayfuentesLorente_2026_PAGE | relevant | 8 | 2 | The paper describes a simulation study using a population PK model for colistin in neonates but does not report the specific numeric parameter values (clearance, volume) for the colistin model, only relative bias and RSE of sampling strategies. |
| popPK | Rognås_2021_PAGE | irrelevant | 0 | 0 | The study models the effect of colistin on serum creatinine (pharmacodynamics/toxicity) rather than the pharmacokinetic disposition parameters (CL, V, Q, etc.) of colistin itself, which were derived from a previously published model. |
| popPK | Sun_2025 | relevant | 10 | 0 | The paper describes a population PK model for colistin sulfate in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Sörensson_2022_PAGE | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic (morphological) study of bacteria and does not report population pharmacokinetic disposition parameters (CL, V, etc.) for colistin in a biological host. |
| popPK | Zabidi_2021 | irrelevant | 2 | 0 | This is a systematic review that discusses discrepancies in PK parameters but does not provide original quantitative values or a specific population PK model in the provided evidence. |
| popPK | Zamri_2025 | irrelevant | 2 | 3 | This is a systematic review summarizing ranges from other studies rather than reporting original quantitative PK parameters or a specific population PK model for colistin. |
| popPK | Zhao_2019_PAGE | irrelevant | 0 | 0 | This is an in vitro in silico PKPD study of antibiotic combination effects, not a pharmacokinetic study of colistin disposition in a host. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcolistin%5D&amp;body=Drug%3A%20colistin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_colistin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-04 17:45 UTC</sub>
