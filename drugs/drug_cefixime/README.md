<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01D&quot;,&quot;href&quot;:&quot;atc/J01D.md&quot;},{&quot;label&quot;:&quot;cefixime&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cefixime_AlmelaFerrer2026_reference&quot;,&quot;label&quot;:&quot;Almela-Ferrer_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cefixime/Cefixime_AlmelaFerrer2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# cefixime

- **generic name:** cefixime
- **ATC codes:** `J01DD08`, `J01RA15`, `J01RA16`
- **DrugBank:** [DB00671](https://go.drugbank.com/drugs/DB00671) · **PubChem:** [CID 5362065](https://pubchem.ncbi.nlm.nih.gov/compound/5362065)
- **molar mass:** 453.45 g/mol (C16H15N5O7S2) — DrugBank
- **groups:** approved, investigational

## About

Cefixime is a third-generation cephalosporin antibiotic used to treat bacterial infections such as pneumonia, urinary tract infections, and gonorrhea. The medication is given by mouth in forms including capsules, tablets, and liquid suspensions. It is listed as a World Health Organization essential medicine and is available as a generic product in the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q163901](https://www.wikidata.org/wiki/Q163901), [Wikipedia](https://en.wikipedia.org/wiki/Cefixime?oldid=1378445501) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Start here

> **Almela-Ferrer_2026_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> review reference. [Run it in the simulator](drugs/drug_cefixime/Cefixime_AlmelaFerrer2026_reference.md?tab=Simulation) · [record](drugs/drug_cefixime/Cefixime_AlmelaFerrer2026_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: param_derived: model built from a descriptive PD paper's PK values, not a model…</sub> | [Almela-Ferrer_2026_reference](drugs/drug_cefixime/Cefixime_AlmelaFerrer2026_reference.md) | ▶ model + simulator | 1-compartment, oral | 3 | Almela-Ferrer MDR et al., Molecular epidemiology and pharmacokine…, European journal of clinica… (2026) | [10.1007/s10096-026-05591-5](https://doi.org/10.1007/s10096-026-05591-5) |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Yamaoka_1990_reference](drugs/drug_cefixime/Cefixime_Yamaoka1990_reference.md) | — | 1-compartment (no model) | 0 | Yamaoka K et al., Analysis of enterohepatic circulation o…, Journal of pharmacokinetics… (1990) | [10.1007/BF01073938](https://doi.org/10.1007/BF01073938) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Foerster_2016_resp](drugs/drug_cefixime/pd_Foerster_2016_resp.md) | bacterial growth rate ← cefixime · direct sigmoid Emax (Hill) effect | — | Foerster S et al., Time-kill curve analysis and pharmacody…, BMC microbiology (2016) | [10.1186/s12866-016-0838-9](https://doi.org/10.1186/s12866-016-0838-9) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Liu_2005_2_bacterial_time_kill_curves](drugs/drug_cefixime/pd_Liu_2005_2_bacterial_time_kill_curves.md) | bacterial time-kill curves ← cefixime · direct sigmoid Emax (Hill) effect | — | Liu P et al., Pharmacokinetic-pharmacodynamic modelli…, International journal of an… (2005) | [10.1016/j.ijantimicag.2004.09.012](https://doi.org/10.1016/j.ijantimicag.2004.09.012) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=cefixime).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC15A1` inhibitor/substrate | DrugBank actor |
| metabolism | kidney | `SLC22A7` inhibitor/substrate | DrugBank actor |
| metabolism | liver | `SLC22A7` inhibitor/substrate | DrugBank actor |
| excretion | kidney | `SLC15A2` inhibitor, `SLC22A8` substrate | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 11:01 | 19:08 | 1/1/0 | 2/0/0 | 0/0/0 | 713,093/35,846 | einfracz / qwen3.8-27b | 29 | 3/21 | 29/0 | 0 |

## Coverage

- **PubMed hits:** 177 matched, 85 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Khadam_2019.pdf` | Khadam MW et al., Disposition kinetics, renal clearance a…, JPMA. The Journal of the Pa… (2019) | popPK | 10 |  | [30890829](https://pubmed.ncbi.nlm.nih.gov/30890829) | The paper reports quantitative PK parameters (CL, V, t1/2) for cefixime in humans with specific numeric values provided in the abstract. |
| `Yamaoka_1990.pdf` | Yamaoka K et al., Analysis of enterohepatic circulation o…, Journal of pharmacokinetics… (1990) | popPK | 9 | [10.1007/BF01073938](https://doi.org/10.1007/BF01073938) | [2280349](https://pubmed.ncbi.nlm.nih.gov/2280349) | The study reports quantitative parameters (recovery ratios, mean transit times) for cefixime PK in rats, though specific standard parameters like CL or V are not explicitly listed in the abstract snippet. |
| `Yano_1991.pdf` | Yano Y et al., Effect of perfusion rate on the local d…, Drug metabolism and disposi… (1991) | popPK | 8 |  | [1687006](https://pubmed.ncbi.nlm.nih.gov/1687006) | The study reports quantitative disposition parameters (partition ratio, volume of blood space, irreversible transfer rate) for cefixime in a rat liver perfusion system, which is a valid in-vivo pharmacokinetic model, though not a systemic population PK model. |

<sub>queue written 2026-10-07 10:52 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdallah_2026 | irrelevant | 0 | 0 | The paper is a review on biogenic nanoparticles for antibiotic resistance and does not contain pharmacokinetic data or parameters for cefixime. |
| popPK | Almela-Ferrer_2026 | relevant | 4 | 7 | Cefixime is one of several drugs included in a PK/PD analysis using literature-derived parameters (F, Ka, Vd), not a primary PK study, but numeric values are present in the table. |
| popPK | Alonso_2021 | irrelevant | 3 | 4 | This is a PK/PD simulation study for N. gonorrhoeae that utilizes literature-derived pharmacokinetic parameters for cefixime (CL/F, Vd, Ka) rather than conducting an original population-PK study to estimate these parameters. |
| popPK | Brennan_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of irinotecan and gefitinib, not cefixime. |
| popPK | Cappelletty_1996 | irrelevant | 1 | 0 | This is an in vitro pharmacodynamic study where cefixime is a comparator drug with simulated PK, not a study measuring actual disposition parameters for cefixime. |
| popPK | Cattrall_2019 | irrelevant | 0 | 0 | The paper is a review/simulation study focusing on PK/PD of other antibiotics (amoxicillin, ciprofloxacin, etc.), and cefixime is only mentioned as a comparator in the discussion without any quantitative PK data provided. |
| popPK | DuBois_2012 | irrelevant | 0 | 0 | The study concerns vincristine, irinotecan, and MIBG, not cefixime. |
| PGx | DuBois_2015 | not_relevant | 0 | 0 | The study investigates the impact of UGT1A1 genotype on the toxicity profile (thrombocytopenia, diarrhoea) of irinotecan and 131I-MIBG, not on the PK or PD parameters of cefixime. |
| popPK | Foerster_2016 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic time-kill curve analysis, not a pharmacokinetic study, and reports no disposition parameters (CL, V, ka) for cefixime. |
| popPK | Furman_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of irinotecan and gefitinib, not cefixime. |
| popPK | Haseeb_2022 | irrelevant | 0 | 0 | The paper is a systematic review of beta-lactams in general, and the provided evidence contains PK data for other antibiotics (e.g., amoxicillin, piperacillin, cefotaxime) but no specific numeric PK parameters for cefixime. |
| popPK | Hsu_2021 | irrelevant | 0 | 0 | The study is a microbiological/mechanistic analysis of an antipsychotic derivative against Salmonella, where cefixime is used only as a comparator antibiotic in an in-vitro cell assay without any pharmacokinetic modeling or parameter estimation. |
| popPK | Kartbayeva_2026 | irrelevant | 0 | 0 | The paper is a review of phytochemistry and pharmacological activities of Cirsium plants and contains no data regarding cefixime. |
| PGx | Kolluru_2025 | not_relevant | 0 | 0 | The paper focuses on machine learning prediction of bacterial antimicrobial resistance in Neisseria gonorrhoeae, not on human pharmacogenomics or PK/PD parameters of cefixime. |
| popPK | Kong_2022 | irrelevant | 2 | 0 | This is a study protocol for a trial that plans to measure PK parameters for cefixime, but it does not contain the results or any quantitative parameter values. |
| popPK | Li_2009 | irrelevant | 0 | 0 | The study evaluates cefaclor and amoxicillin, not cefixime. |
| popPK | Liu_2005 | irrelevant | 3 | 0 | The study provides summary AUC and tissue penetration data but does not report specific compartmental pharmacokinetic parameters (CL, V, Q, ka) required for extraction, and cefixime serves as a comparator to cefpodoxime. |
| popPK | Liu_2005_2 | irrelevant | 2 | 0 | The paper is an in vitro PK-PD study focusing on antibacterial activity (EC50) rather than reporting quantitative human population pharmacokinetic disposition parameters (CL, V) for cefixime, and the PK profiles were simulated from external sources. |
| popPK | Mohammed_2026 | irrelevant | 0 | 0 | The study describes a fluorescent sensing probe for detecting moxifloxacin and lists cefixime only as a chemical interferent; it contains no pharmacokinetic data or disposition parameters for cefixime. |
| popPK | Nakijoba_2025 | irrelevant | 0 | 0 | The paper is a cross-sectional survey of medication use and safety in breastfeeding women, not a pharmacokinetic study, and contains no quantitative PK parameters for cefixime. |
| popPK | Nakijoba_2025_2 | irrelevant | 0 | 0 | The paper is an epidemiological survey of medicine use during breastfeeding and does not report quantitative pharmacokinetic parameters for cefixime. |
| PGx | Niwa_2004 | not_relevant | 0 | 0 | The study investigates drug-drug interaction potential via CYP inhibition in pooled microsomes and does not involve genetic variants or pharmacogenomics. |
| popPK | Pérez-Blanco_2022 | irrelevant | 0 | 0 | This is a special issue introduction/overview that mentions cefixime only in the context of a PK/PD study on gonorrhea treatment, without reporting specific population PK parameters or numeric values for cefixime itself. |
| popPK | Quilter_2021 | irrelevant | 0 | 0 | The paper reports antimicrobial susceptibility (MIC) data for N. gonorrhoeae, not pharmacokinetic parameters for cefixime. |
| popPK | Salamat_2026 | irrelevant | 0 | 0 | The paper is a review of chitosan-based hydrogels and contains no pharmacokinetic data or parameters for cefixime. |
| PGx | Shimuta_2022 | not_relevant | 0 | 0 | The paper describes a diagnostic assay to detect bacterial penA mutations that affect drug susceptibility, not a human pharmacogenomic effect on PK/PD. |
| popPK | Torumkuney_2020_2 | irrelevant | 0 | 0 | The paper reports antibiotic susceptibility profiles (MICs) for bacteria, not pharmacokinetic parameters for cefixime. |
| popPK | Unemo_2024 | irrelevant | 0 | 0 | The paper describes the characterization of Neisseria gonorrhoeae reference strains for antimicrobial resistance surveillance, containing MIC and genomic data but no pharmacokinetic parameters for cefixime. |
| popPK | Wang_2019 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for tacrolimus, not cefixime. |
| popPK | Whittles_2017 | irrelevant | 0 | 0 | The paper is an epidemiological modeling study of Neisseria gonorrhoeae resistance dynamics, not a pharmacokinetic study of the drug cefixime. |
| popPK | Yano_1991 | relevant | 8 | 4 | The study reports quantitative disposition parameters (partition ratio, volume of blood space, irreversible transfer rate) for cefixime in a rat liver perfusion system, which is a valid in-vivo pharmacokinetic model, though not a systemic population PK model. |
| popPK | Zhakipbekov_2026 | irrelevant | 0 | 0 | The paper is a review of the plant Cirsium arvense and does not study cefixime or report any pharmacokinetic parameters for it. |
| popPK | Zhong_2024 | irrelevant | 0 | 0 | The paper is a Monte Carlo simulation using literature-derived PK parameters, but it reports no original quantitative PK parameter values for cefixime (CL, Vd, etc.) in the provided evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcefixime%5D&amp;body=Drug%3A%20cefixime%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cefixime%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 10:52 UTC</sub>
