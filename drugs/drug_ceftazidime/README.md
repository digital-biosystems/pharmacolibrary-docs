<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01D&quot;,&quot;href&quot;:&quot;atc/J01D.md&quot;},{&quot;label&quot;:&quot;ceftazidime&quot;}]"></div>

# ceftazidime

- **generic name:** ceftazidime
- **ATC codes:** `J01DD02`
- **DrugBank:** [DB00438](https://go.drugbank.com/drugs/DB00438) · **PubChem:** [CID 5481173](https://pubchem.ncbi.nlm.nih.gov/compound/5481173)
- **molar mass:** 546.576 g/mol (C22H22N6O7S2) — DrugBank
- **groups:** approved, investigational

## About

Ceftazidime is a third-generation cephalosporin antibiotic used to treat bacterial infections including pneumonia, meningitis, and sepsis. It is widely used and listed as an essential medicine.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q808845](https://www.wikidata.org/wiki/Q808845), [Wikipedia](https://en.wikipedia.org/wiki/Ceftazidime?oldid=1338929532) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ceftazidime | parent | 546.576 | C22H22N6O7S2 | DrugBank | [5481173](https://pubchem.ncbi.nlm.nih.gov/compound/5481173) | SanzCodina_2023_PAGE |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [SanzCodina_2023_PAGE_reference](drugs/drug_ceftazidime/Ceftazidime_SanzCodina2023_reference.md) | — | 1-compartment (no model) | 4 | Maria Sanz Codina et al., Evaluating ceftazidime-avibactam exposu…, PAGE (2023) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Aubry_2025_B](drugs/drug_ceftazidime/pd_Aubry_2025_B.md) | total bacterial population ← ceftazidime/avibactam · direct Emax (saturable) effect | — | Aubry R et al., PKPD modeling of the inoculum effect of…, Antimicrobial agents and ch… (2025) | [10.1128/aac.01797-24](https://doi.org/10.1128/aac.01797-24) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [HinojalZazo_2024_PAGE_bacterial_growth_and_death](drugs/drug_ceftazidime/pd_HinojalZazo_2024_PAGE_bacterial_growth_and_death.md) | bacterial growth and death ← ceftazidime · inhibition effect | — | Hinojal Zazo et al., Dosing evaluation of ceftazidime/avibac…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Kristoffersson_2017_PAGE_CFU](drugs/drug_ceftazidime/pd_Kristoffersson_2017_PAGE_CFU.md) | CFU count ← ceftazidime · disease-progression model | — | Anders N. Kristoffersson et al., A Novel Mechanism-Based Pharmacokinetic…, PAGE (2017) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Kristoffersson_2017_PAGE_CFU_2](drugs/drug_ceftazidime/pd_Kristoffersson_2017_PAGE_CFU_2.md) | CFU count ← ceftazidime · direct sigmoid Emax (Hill) effect | — | Anders N. Kristoffersson et al., A Novel Mechanism-Based Pharmacokinetic…, PAGE (2017) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from keyword rules on the title and abstract — no LLM answer yet).">in vitro</span> | [Kroemer_2022_PAGE_R](drugs/drug_ceftazidime/pd_Kroemer_2022_PAGE_R.md) | bacterial concentration (resistant subpopulation) ← ceftazidime/avibactam · direct sigmoid Emax (Hill) effect | — | Kroemer et al., A general pharmacodynamic interaction m…, PAGE (2022) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from keyword rules on the title and abstract — no LLM answer yet).">in vitro</span> | [Kroemer_2022_PAGE_S](drugs/drug_ceftazidime/pd_Kroemer_2022_PAGE_S.md) | bacterial concentration (susceptible subpopulation) ← ceftazidime/avibactam · direct sigmoid Emax (Hill) effect | — | Kroemer et al., A general pharmacodynamic interaction m…, PAGE (2022) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Olivares_2024_PAGE_Shannon_index](drugs/drug_ceftazidime/pd_Olivares_2024_PAGE_Shannon_index.md) | Shannon index ← ceftazidime · indirect response — drug inhibits the production of Shannon index | — | Carlos Olivares et al., Mathematical Modeling Of Gut Microbiota…, PAGE (2024) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 19:24 | 0:00 | 1/0/0 | 7/0/0 | 0/0/0 | 1,597/101 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 247 matched, 20 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Carrothers_2014_ACoP_2.pdf` | Carrothers et al., Population Pharmacokinetic Modeling of… (2014) | popPK | 9 |  |  | The paper reports a population PK model for IV ceftazidime, but the provided Table 1 contains parameters for oral formulations (Ka, F, ALAG) which are inconsistent with the IV study design and likely refer to the co-drug Avibactam or are missing the specific IV Ceftazidime parameter table. |

<sub>queue written 2026-12-07 19:24 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abduljalil_2023_PAGE | relevant | 4 | 2 | The paper applies a PBPK model for ceftazidime in humans and reports predicted concentration metrics (Cmax, duration above MIC) and a placental clearance parameter, but does not explicitly list standard population PK parameters like CL, V, or Q for the subject drug. |
| popPK | Al_2023 | relevant | 10 | 0 | The study reports population PK modeling of ceftazidime but the specific numeric parameter values are not present in the provided evidence. |
| popPK | Aubry_2024_PAGE | relevant | 9 | 3 | The study provides a population PK model for ceftazidime in rabbits, but specific parameter values (CL, V) are not explicitly listed in the text, only terminal half-lives and qualitative model descriptions. |
| popPK | Aubry_2025 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic investigation of the inoculum effect, and the pharmacokinetic data for ceftazidime is cited from a previous external study (Sy et al., 2018) rather than reported as original quantitative disposition parameters in this paper. |
| popPK | Benítez-Cano_2026 | relevant | 10 | 4 | The study develops a population PK model for ceftazidime in humans, but specific parameter estimates (CL, V, Q) are not listed in the provided text, likely residing in the supplementary material. |
| popPK | Carrothers_2014_ACoP_2 | relevant | 9 | 2 | The paper reports a population PK model for IV ceftazidime, but the provided Table 1 contains parameters for oral formulations (Ka, F, ALAG) which are inconsistent with the IV study design and likely refer to the co-drug Avibactam or are missing the specific IV Ceftazidime parameter table. |
| popPK | Cojutti_2024 | irrelevant | 0 | 0 | The study focuses on the PK/PD of the combination antibiotic ceftazidime/avibactam, not ceftazidime monotherapy, and no specific numeric PK parameters for ceftazidime are provided in the evidence. |
| popPK | DAgate_2021_PAGE | irrelevant | 3 | 0 | The paper is a PK/PD simulation study that does not report original numeric population pharmacokinetic parameter estimates (CL, V, etc.) for ceftazidime in the evidence provided. |
| popPK | Han_2025 | irrelevant | 3 | 0 | This is a Monte Carlo simulation study using pre-existing PK parameters to evaluate dosing regimens, and no original quantitative PK parameter values (CL, V, etc.) for ceftazidime are provided in the evidence. |
| popPK | HinojalZazo_2024_PAGE | irrelevant | 2 | 0 | The paper is a PK/PD simulation study that does not report new quantitative PK parameter estimates (CL, V, Q, ka) for ceftazidime, but rather uses a model to evaluate dosing regimens. |
| popPK | Karakonstantis_2024 | irrelevant | 0 | 0 | This is a systematic review of cefiderocol antimicrobial susceptibility, not a pharmacokinetic study of ceftazidime. |
| popPK | Kristoffersson_2017_PAGE | irrelevant | 0 | 0 | The study is an in-vitro pharmacokinetic-pharmacodynamic (PKPD) model of bacterial efficacy and drug degradation, not a study of the drug's disposition in a host organism (human or animal). |
| popPK | Lombardi_2024 | irrelevant | 0 | 0 | The paper is a review of new antibiotics in liver transplantation and discusses ceftazidime only as part of the ceftazidime/avibactam combination without reporting specific quantitative pharmacokinetic parameters (CL, V, ka) for ceftazidime alone. |
| popPK | Nichols_2018 | irrelevant | 0 | 0 | The paper is a review focused on the PK/PD targets of the beta-lactamase inhibitor avibactam, not on the quantitative pharmacokinetic parameters of the subject drug ceftazidime. |
| popPK | Nichols_2022 | irrelevant | 2 | 0 | This is a review of translational biology and PK/PD that reports qualitative efficacy and simulation percentages rather than original quantitative PK parameters (CL, V, Q) for ceftazidime. |
| popPK | OJeanson_2023_PAGE | irrelevant | 5 | 0 | The paper is a simulation study that uses population PK parameters for ceftazidime extracted from the literature, but does not report original quantitative PK parameter values (like CL or V) in the evidence provided. |
| popPK | Olivares_2024_PAGE | relevant | 7 | 4 | The study describes a population PK model for ceftazidime (2-compartment) and reports qualitative model structure, but specific parameter values (CL, V, etc.) are not explicitly listed in the provided text. |
| popPK | Qian_2026 | irrelevant | 1 | 0 | The study reports exposure-response relationships and trough concentrations (Cmin) for ceftazidime-avibactam but does not provide quantitative pharmacokinetic disposition parameters such as clearance, volume of distribution, or a compartmental model. |
| popPK | Sanoufi_2026_PAGE | relevant | 10 | 4 | The paper is a population pharmacokinetic study of ceftazidime, but the specific numeric parameter values (CL, V) are not explicitly listed in the provided text or evidence, only described qualitatively with covariate influences. |
| popPK | Sy_2019 | relevant | 8 | 0 | The paper describes population PK models for ceftazidime but the provided text is an abstract/overview that lacks specific numeric parameter values (CL, V, Q). |
| popPK | VanOs_2025_PAGE | irrelevant | 2 | 0 | The paper is a PK/PD simulation study that cites existing population PK models (specifically Wang et al. 2018) for ceftazidime rather than reporting original quantitative disposition parameters for the drug itself. |
| popPK | VanOs_2026_PAGE | irrelevant | 3 | 0 | The study simulates PK/PD for ceftazidime using a published model but does not report new quantitative PK parameter values or a new population model for the drug itself in the evidence provided. |
| popPK | Zhanel_2019 | irrelevant | 0 | 0 | The paper is a review of cefiderocol, and ceftazidime is only mentioned as a structural or clinical comparator without any quantitative PK parameters being reported for it. |
| popPK | Zhuang_2013_ACoP | irrelevant | 1 | 0 | This is an in vitro PK/PD study focusing on the novel drug vertilmicin, with ceftazidime serving only as a comparator agent in combination therapy, and no quantitative human or animal PK parameters for ceftazidime are reported. |
| popPK | de_2018 | irrelevant | 2 | 0 | This is a review article discussing clinical applications of population PK models generally, without providing specific quantitative PK parameters for ceftazidime or any other specific antibiotic. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bceftazidime%5D&amp;body=Drug%3A%20ceftazidime%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ceftazidime%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 08:14 UTC</sub>
