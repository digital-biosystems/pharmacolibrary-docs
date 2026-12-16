<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Indian frankincense&quot;}]"></div>

# Indian frankincense

- **generic name:** Indian frankincense
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14275](https://go.drugbank.com/drugs/DB14275) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Boswellia_serrata">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| 11-Keto beta-Boswellic Acid | metabolite | 470.694 | C30H46O4 | PubChem | [9847548](https://pubchem.ncbi.nlm.nih.gov/compound/9847548) | Sharma_2004 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Sharma_2004_reference](drugs/drug_indian_frankincense/IndianFrankincense_Sharma2004_reference.md) | held back | 1-compartment, oral | 2 | Sharma S et al., Pharmacokinetic study of 11-Keto beta-B…, Phytomedicine : internation… (2004) | [10.1078/0944-7113-00290](https://doi.org/10.1078/0944-7113-00290) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 03:58 | 10:03 | 1/0/0 | 0/0/0 | 0/0/0 | 482,210/24,919 | einfracz / qwen3.8-27b | 14 | 3/11 | 14/0 | 0 |

## Coverage

- **PubMed hits:** 77 matched, 67 returned
- **screened:** 17  ·  **relevant:** 5
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_7 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Schmiech_2024.pdf` | Schmiech M et al., Single-dose comparative pharmacokinetic…, Phytomedicine : internation… (2024) | popPK | 10 | [10.1016/j.phymed.2024.155863](https://doi.org/10.1016/j.phymed.2024.155863) | [39033725](https://pubmed.ncbi.nlm.nih.gov/39033725) | The study reports quantitative PK parameters (Cmax, AUC, Tmax) for Boswellia serrata (indian frankincense) constituents in humans, though specific numeric values for clearance or half-life may be limited to tables not fully displayed in the abstract. |
| `Sharma_2004.pdf` | Sharma S et al., Pharmacokinetic study of 11-Keto beta-B…, Phytomedicine : internation… (2004) | popPK | 9 | [10.1078/0944-7113-00290](https://doi.org/10.1078/0944-7113-00290) | [15070181](https://pubmed.ncbi.nlm.nih.gov/15070181) | The study reports specific pharmacokinetic parameters (Cmax, tmax, t1/2, Vd, Cl, AUC) for 11-Keto beta-Boswellic Acid, a major metabolite/component of the indian_frankincense extract Boswellia serrata, in human subjects. |
| `Kulkarni_2021.pdf` | Kulkarni PD et al., Pharmacokinetics of solid lipid Boswell…, Drug metabolism and persona… (2021) | popPK | 8 | [10.1515/dmpt-2020-0176](https://doi.org/10.1515/dmpt-2020-0176) | [34412175](https://pubmed.ncbi.nlm.nih.gov/34412175) | The study reports specific pharmacokinetic parameters (Cmax, AUC, t1/2) for Boswellia serrata extract constituents (AKBA and KBA), which are the active components of Indian frankincense, in human subjects. |
| `Fan_2023.pdf` | Fan RY et al., Comparative Analysis of Pharmacokinetic…, Current drug metabolism (2023) | popPK | 7 | [10.2174/1389200224666230808090614](https://doi.org/10.2174/1389200224666230808090614) | [37559536](https://pubmed.ncbi.nlm.nih.gov/37559536) | While the study reports PK parameters (CL, t1/2, AUC) for frankincense components in rats, the evidence provided contains only qualitative descriptions and no specific numeric values. |
| `Bhushan_2007.pdf` | Bhushan S et al., A triterpenediol from Boswellia serrata…, Apoptosis : an internationa… (2007) | pd | 4 | [10.1007/s10495-007-0105-5](https://doi.org/10.1007/s10495-007-0105-5) | [17636381](https://www.ncbi.nlm.nih.gov/pubmed/17636381) | metadata signals extractable PD data (IC50) |
| `Raina_2022.pdf` | Raina D et al., Boswellic acids, as novel inhibitor tar…, Archives of microbiology (2022) | pd | 4 | [10.1007/s00203-022-03066-7](https://doi.org/10.1007/s00203-022-03066-7) | [35819545](https://www.ncbi.nlm.nih.gov/pubmed/35819545) | metadata signals extractable PD data (IC50) |
| `Wildfeuer_1998.pdf` | Wildfeuer A et al., Effects of boswellic acids extracted fr…, Arzneimittel-Forschung (1998) | pd | 4 |  | [9689425](https://www.ncbi.nlm.nih.gov/pubmed/9689425) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 03:55 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ali_2026 | irrelevant | 0 | 0 | The paper is a review of plant-derived bioactives (curcumin, boswellic acids, etc.) focused on inflammatory mechanisms, and does not report pharmacokinetic parameters for indian_frankincense. |
| popPK | Ammon_2016 | irrelevant | 0 | 0 | The paper is a narrative review of boswellic acids (indian frankincense) that discusses pharmacokinetics qualitatively without reporting any quantitative PK parameters (CL, V, half-life, etc.) or compartmental models. |
| popPK | Bairwa_2016 | irrelevant | 1 | 1 | The study is on 11-keto-β-boswellic acid (KBA) from Boswellia serrata (Indian Frankincense), which is a different chemical entity than the specific drug "indian_frankincense" (which typically implies the resin or a specific standardized extract, often used in traditional medicine contexts where "indian_frankincense" might be a mislabel for *Boswellia serrata* but the prompt asks for the drug `indian_frankincense`). More critically, even if KBA is considered a representative compound, the text provides NO numeric PK parameters (Cmax, AUC, CL, Vd, t1/2) in the provided evidence; it only mentions a "7-fold increase in bioavailability" without stating the absolute values. |
| popPK | Biswas_2026 | irrelevant | 0 | 0 | The paper is a review on inflammatory pathways and phytochemicals, not a pharmacokinetic study of indian_frankincense, and contains no quantitative PK parameters. |
| popPK | Börner_2021 | irrelevant | 0 | 0 | The paper focuses on in vitro pharmacological activities and chemical composition analysis, not on population pharmacokinetic modeling or quantitative disposition parameters for Indian frankincense. |
| popPK | Choudhary_2023 | irrelevant | 0 | 0 | The study investigates BA-25 (an analogue of boswellic acid) and methotrexate, not indian_frankincense (typically referring to the resin or its primary constituents), and the PK parameters provided are for BA-25. |
| popPK | Chrubasik-Hausmann_2026 | irrelevant | 0 | 0 | The paper is a narrative review discussing Curcumin and Boswellia (Indian Frankincense) generally without reporting specific quantitative pharmacokinetic parameter values (CL, V, ka) for the drug. |
| popPK | Cometa_2023 | irrelevant | 0 | 0 | The paper is a materials science study characterizing the physical and chemical properties of hybrid composites (Boswellia serrata extract in layered double hydroxides) using in-vitro methods (TGA, PXRD, XPS, antimicrobial assays) and contains no pharmacokinetic modeling or quantitative disposition parameters (CL, V, ka, etc.). |
| popPK | Ding_2016 | irrelevant | 0 | 0 | The study focuses on Acetyl-11-Keto-β-Boswellic Acid (AKBA) as the subject drug for neuroprotection, not Indian frankincense as the specific subject, and lacks specific numeric PK parameters for the requested drug. |
| popPK | Fan_2023 | irrelevant | 7 | 0 | While the study reports PK parameters (CL, t1/2, AUC) for frankincense components in rats, the evidence provided contains only qualitative descriptions and no specific numeric values. |
| popPK | Fatima_2025 | irrelevant | 0 | 0 | The paper is a narrative review on nutraceutical formulations for chronic diseases and does not contain pharmacokinetic data or quantitative disposition parameters for indian_frankincense. |
| popPK | Fatima_2026 | irrelevant | 0 | 0 | The paper is a review of boswellic acids (constituents of frankincense) focusing on anticancer effects and SAR, without reporting specific quantitative PK parameter values for the drug. |
| popPK | Goswami_2018 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on antiviral activity against HSV-1 and contains no pharmacokinetic data for indian_frankincense (Boswellia serrata). |
| popPK | Kalita_2026 | irrelevant | 1 | 0 | This is a review article discussing general phytochemicals (including terpenoids like boswellic acids) without providing specific quantitative PK parameter values for "indian_frankincense" as the subject drug. |
| popPK | Kocyigit_2026 | irrelevant | 0 | 0 | The paper is a review of herbal-asthma drug interactions and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for Indian frankincense (Boswellia serrata). |
| PGx | Kocyigit_2026 | not_relevant | 0 | 0 | The paper reviews herb-drug interactions and proposes a future framework, but does not report specific pharmacogenomic effects (gene variants changing PK/PD) for Indian frankincense (Boswellia serrata). |
| popPK | Kosolapov_2025 | irrelevant | 0 | 0 | The paper is a review of separation methods for analyzing boswellic acids and does not report quantitative pharmacokinetic parameters for indian_frankincense. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The study investigates Boswellia serrata, not Indian frankincense (Boswellia carterii), and the drug of interest is not the subject of the PK modeling. |
| popPK | Peng_2025 | irrelevant | 0 | 0 | The paper is a mechanistic review of boswellic acids focusing on anti-inflammatory pathways and formulation challenges, with no quantitative population pharmacokinetic parameter values reported. |
| popPK | Ragab_2024 | irrelevant | 0 | 0 | The paper is a narrative review focused on the chemistry, synthesis, and pharmacological mechanisms (cytotoxicity, inflammation) of boswellic acids, containing no quantitative population pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Roy_2019 | irrelevant | 1 | 0 | The paper is a review of boswellic acids (a component of frankincense) discussing pharmacological potential and mentioning PK limitations qualitatively, but it provides no original quantitative PK parameter values for indian_frankincense. |
| popPK | Samala_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of glyburide (the subject drug of interest) and the effects of boswellic acids (derived from frankincense) as a modulator, rather than the pharmacokinetics of boswellic acids themselves. |
| popPK | Sethi_2022 | irrelevant | 0 | 0 | This is a narrative review discussing the mechanisms and efficacy of curcumin and boswellic acids, containing no original quantitative pharmacokinetic parameter values for the subject drug. |
| popPK | Sharma_2010 | irrelevant | 2 | 0 | The study uses an ex-vivo everted intestine sac technique and lacks in-vivo pharmacokinetic data or quantitative parameters like clearance and volume for boswellic acid (Indian frankincense). |
| popPK | Talath_2026 | irrelevant | 0 | 0 | This is a review of natural supplements in breast cancer, and while it mentions boswellic acid (a component of frankincense), it does not provide quantitative pharmacokinetic parameters (CL, V, etc.) for indian_frankincense. |
| popPK | Vang_2026 | irrelevant | 0 | 0 | The study investigates the antimicrobial mechanism of action of Boswellia serrata extract in cell cultures (in vitro) and does not report any pharmacokinetic parameters for the drug. |
| popPK | Wang_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of boswellic acids from Boswellia serrata, not the drug indian_frankincense (which typically refers to Commiphora wightii or similar species, or is a misidentified target). |
| popPK | Weber_2006 | irrelevant | 0 | 0 | The study is an in vitro investigation of Pgp transport modulation by boswellic acids and does not report population pharmacokinetic parameters for the drug. |
| popPK | Xia_2017 | irrelevant | 0 | 0 | The paper is a clinical case report on cancer chemoprevention and explicitly states that pharmacokinetic studies are needed in the future, providing no quantitative disposition parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bindian_frankincense%5D&amp;body=Drug%3A%20indian_frankincense%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_indian_frankincense%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 03:56 UTC</sub>
