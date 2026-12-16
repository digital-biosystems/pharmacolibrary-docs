<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Garlic oil&quot;}]"></div>

# Garlic oil

- **generic name:** Garlic oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15989](https://go.drugbank.com/drugs/DB15989) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Garlic_oil">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM popPK screen).">other animal</span> | [Verdú_2023_EAG](drugs/drug_garlic_oil/pd_Verd_2023_EAG.md) | antennal response ← garlic oil · direct sigmoid Emax (Hill) effect | — | Verdú JR et al., Nontoxic effects of thymol, carvacrol,…, PloS one (2023) | [10.1371/journal.pone.0295753](https://doi.org/10.1371/journal.pone.0295753) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 01:54 | 6:36 | 0/0/0 | 0/1/0 | 0/0/0 | 201,344/9,123 | einfracz / qwen3.8-27b | 7 | 0/7 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 61 matched, 60 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Egen-Schwind_1992.pdf` | Egen-Schwind C et al., Pharmacokinetics of vinyldithiins, tran…, Planta medica (1992) | popPK | 9 | [10.1055/s-2006-961379](https://doi.org/10.1055/s-2006-961379) | [1620748](https://pubmed.ncbi.nlm.nih.gov/1620748) | The study reports compartmental pharmacokinetic parameters (t1/2, ke, Cltot, AUC, Vd) for garlic oil constituents (vinyldithiins) in rats, but no specific numeric values are present in the provided evidence. |
| `Wencui_2015.pdf` | Wencui Z et al., Preparation of solid lipid nanoparticle…, European review for medical… (2015) | popPK | 8 |  | [26502865](https://pubmed.ncbi.nlm.nih.gov/26502865) | The paper describes an in vivo pharmacokinetic study of garlic oil (specifically its metabolites DATS and DADS) in rats, but the abstract only provides qualitative descriptions ("rapid") rather than specific numeric PK parameter values (CL, V, t1/2, etc.). |
| `Sun_2006.pdf` | Sun X et al., Simultaneous determination of diallyl t…, Die Pharmazie (2006) | popPK | 5 |  | [17283653](https://pubmed.ncbi.nlm.nih.gov/17283653) | The paper describes a pharmacokinetic study of garlic oil in rats but the evidence provided contains only analytical method validation data (calibration, LOD, RSD) without any numeric PK parameter values (CL, V, t1/2). |
| `Gurley_2005.pdf` | Gurley BJ et al., Clinical assessment of effects of botan…, Drugs & aging (2005) | pgx | 7 | [10.2165/00002512-200522060-00006](https://doi.org/10.2165/00002512-200522060-00006) | [15974642](https://www.ncbi.nlm.nih.gov/pubmed/15974642) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Foster_2001.pdf` | Foster BC et al., An in vitro evaluation of human cytochr…, Journal of pharmacy & pharm… (2001) | pgx | 5 |  | [11466175](https://www.ncbi.nlm.nih.gov/pubmed/11466175) | metadata signals extractable PGX data (CYP2C9*2) |

<sub>queue written 2026-12-13 01:53 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Asdaq_2011 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters (CL, Vd, T1/2, ka) for propranolol, with garlic used only as an interacting agent, not as the subject drug. |
| popPK | Azam_2025 | irrelevant | 0 | 0 | The paper is a review of bioactive molecules, mechanisms, and computational predictions, and does not report quantitative pharmacokinetic parameters for garlic oil. |
| popPK | Bagheri_2011 | irrelevant | 0 | 0 | This is a functional/histopathological study on renal reperfusion injury in rats using garlic juice, reporting no pharmacokinetic parameters (CL, V, ka, t1/2) for garlic oil. |
| popPK | Chang_2005 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of garlic oil derivatives on macrophages and does not report pharmacokinetic parameters for garlic oil. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The study focuses on antifungal activity and synthesis of derivatives, containing no pharmacokinetic data. |
| popPK | Cox_2006 | irrelevant | 0 | 0 | The study investigates the effect of garlic on the pharmacokinetics of docetaxel, not the pharmacokinetics of garlic oil itself. |
| popPK | Dorhoi_2006 | irrelevant | 0 | 0 | The study assesses immunomodulatory effects in chickens and does not report pharmacokinetic parameters for garlic oil. |
| popPK | Egen-Schwind_1992 | relevant | 9 | 0 | The study reports compartmental pharmacokinetic parameters (t1/2, ke, Cltot, AUC, Vd) for garlic oil constituents (vinyldithiins) in rats, but no specific numeric values are present in the provided evidence. |
| popPK | El-Saber_2020 | irrelevant | 2 | 1 | The paper is a review that summarizes pharmacokinetic data for allicin (not garlic oil) and contains no quantitative population-PK parameters (CL, V, Q, ka) for garlic oil. |
| popPK | Elmowalid_2019 | irrelevant | 0 | 0 | The study focuses on antibacterial and immunomodulatory effects in broiler chicks, not pharmacokinetic parameters. |
| popPK | Elsebai_2022 | irrelevant | 0 | 0 | The paper is a review of the antiviral and pharmacological activities of essential oils, containing no pharmacokinetic modeling or quantitative disposition parameters for garlic oil. |
| popPK | Farid_2022 | irrelevant | 0 | 0 | The study evaluates the efficacy of garlic in treating cryptosporidiosis in mice (parasitology/immunology), but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for garlic oil. |
| popPK | Fatima_2025 | irrelevant | 0 | 0 | The paper is a narrative review on nutraceutical formulations for chronic diseases; garlic oil is mentioned only as an example of a nutraceutical in a formulation table (Table 4) without any pharmacokinetic data or quantitative parameters. |
| PGx | Fisher_2007 | not_relevant | 1 | 5 | The paper studies the induction of drug-metabolizing enzymes by garlic oil constituents in animal models, not the effect of human gene variants on the PK/PD of garlic oil. |
| PGx | Foster_2001 | not_relevant | 0 | 0 | The study evaluates in vitro inhibition of CYP/P-gp by garlic, but does not report pharmacogenomic effects (gene variants) on PK/PD parameters. |
| PGx | Fujita_2001 | not_relevant | 0 | 0 | The paper examines the inhibitory effects of organosulfur compounds on CYP2A6 enzyme activity in vitro, but does not report a pharmacogenomic effect (gene variant/genotype) on the PK or PD parameters of the compound itself. |
| popPK | Garcia_2023 | irrelevant | 0 | 0 | The study focuses on anti-parasitic activity and chemical profiling, using only in-silico/computational PK predictions rather than reporting experimental quantitative disposition parameters for garlic oil. |
| popPK | Giang_2023 | irrelevant | 0 | 0 | This is a clinical trial assessing the efficacy and safety of a garlic-based herbal medicine for COVID-19, with no pharmacokinetic parameters reported. |
| PGx | Gurley_2002 | not_relevant | 0 | 0 | The study examines the effect of garlic oil on CYP activity but does not report any genetic variant, genotype, or pharmacogenomic data associated with these changes. |
| PGx | Gurley_2005 | not_relevant | 0 | 0 | The study examines the effect of garlic oil on CYP activity but does not report the effect of a gene variant or genotype on the pharmacokinetics or pharmacodynamics of garlic oil. |
| popPK | Hu_2005 | irrelevant | 0 | 0 | This is a literature review discussing garlic as a co-administered agent interacting with other drugs (e.g., saquinavir, warfarin), not a study measuring the pharmacokinetic parameters of garlic oil itself. |
| popPK | Izzo_2009 | irrelevant | 0 | 0 | The paper is a systematic review of drug-herb interactions that lists qualitative interactions involving garlic but does not report quantitative pharmacokinetic parameters (e.g., CL, V, ka) for garlic oil itself. |
| popPK | J_2026 | irrelevant | 0 | 0 | The paper describes a therapeutic case series for pyoderma gangrenosum involving mercury sulfide and Allium sativum (garlic), but contains no pharmacokinetic data or disposition parameters for garlic oil. |
| popPK | Jain_2024 | irrelevant | 1 | 0 | The study reports in vitro antibacterial activity (zones of inhibition) and molecular docking binding affinities, but contains no quantitative pharmacokinetic parameters (CL, V, ka, etc.) for garlic oil. |
| popPK | Jain_2025 | irrelevant | 0 | 0 | The paper is a review of garlic byproducts and bioactive properties, explicitly stating that pharmacokinetic data is a future research goal, and contains no PK models or numeric parameters. |
| popPK | Jia_2023 | irrelevant | 0 | 0 | The paper is a review of pharmacological mechanisms of traditional Chinese medicines for gastric mucosal injury and does not contain pharmacokinetic data for garlic oil. |
| popPK | Kalantari_2001 | irrelevant | 0 | 0 | The study evaluates the hepatoprotective effect of garlic oil on acetaminophen toxicity in mice but does not report pharmacokinetic parameters (CL, V, half-life) for garlic oil itself. |
| popPK | Kodera_2017 | irrelevant | 0 | 0 | The paper is a review of S-1-propenyl-l-cysteine (S1PC), a specific amino acid constituent of garlic, and does not report pharmacokinetic parameters for the compound "garlic_oil" or garlic oil as a subject drug. |
| popPK | Lee_2010 | irrelevant | 0 | 0 | The study investigates the effect of garlic oil on the pharmacokinetics of pyridoxine (a component of metadoxine), not the pharmacokinetic parameters of garlic oil itself. |
| popPK | Lee_2012 | irrelevant | 0 | 0 | The study is a clinical trial assessing efficacy (liver enzyme levels) and safety of a drug preparation containing garlic oil, reporting no pharmacokinetic parameters. |
| PGx | Manson_1997 | not_relevant | 0 | 0 | The paper studies the mechanism of action of garlic oil as an enzyme inducer in rats and does not report pharmacogenomic variants affecting the PK or PD of garlic oil itself. |
| popPK | Mariee_2009 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of garlic on diabetic nephropathy and oxidative stress markers, not the pharmacokinetic disposition parameters of garlic oil. |
| popPK | Mohamed_2016 | irrelevant | 0 | 0 | The study investigates immunomodulatory effects (cytokines, immunoglobulins) of garlic oil in rats, containing no pharmacokinetic data or disposition parameters. |
| popPK | Nakamoto_2025 | irrelevant | 2 | 0 | The paper is a review focused on sulfur-containing compounds in aged garlic extract, not the specific PK parameters of garlic oil as the subject drug. |
| popPK | Naseri_2027 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of topical garlic extract for treating genital warts and does not report any pharmacokinetic parameters. |
| popPK | Olukunle_2024 | irrelevant | 0 | 0 | This is an in-silico network pharmacology study on compounds from Allium sativum, reporting no in vivo pharmacokinetic parameters (CL, V, etc.) for garlic oil. |
| popPK | Otunola_2017 | irrelevant | 0 | 0 | The study characterizes silver nanoparticles synthesized from garlic extract for in-vitro antibacterial and antioxidant activity, containing no pharmacokinetic data or disposition parameters for garlic oil. |
| popPK | Prokofeva_2014 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cytotoxicity and cell viability, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Qian_2022 | irrelevant | 0 | 0 | The study investigates the biological effects of garlic oil on fungal germination in soil, not pharmacokinetics. |
| popPK | Shanaida_2026 | irrelevant | 0 | 0 | This is a review of herbal-drug interactions via CYP450 modulation and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for garlic oil as the subject drug. |
| popPK | Smith_2017 | irrelevant | 0 | 0 | The paper is a review of therapies for Pseudomonas infection and mentions garlic oil only as a potential novel agent, without providing any pharmacokinetic data or quantitative parameters. |
| popPK | Sun_2006 | relevant | 5 | 0 | The paper describes a pharmacokinetic study of garlic oil in rats but the evidence provided contains only analytical method validation data (calibration, LOD, RSD) without any numeric PK parameter values (CL, V, t1/2). |
| popPK | Sun_2016 | irrelevant | 0 | 0 | The study focuses on in vitro antioxidant activity and molecular detection of a garlic extract component, not pharmacokinetic parameters of garlic oil. |
| popPK | Tullo_2024 | irrelevant | 0 | 0 | The paper describes the mechanical engineering performance of a garlic bulb-breaking machine, not the pharmacokinetics of garlic oil. |
| popPK | Upadhyay_2024 | irrelevant | 0 | 0 | The study is an in vitro cell culture investigation focusing on anti-cancer mechanisms and cytotoxicity, containing no pharmacokinetic parameters for garlic oil. |
| popPK | Wencui_2015 | relevant | 8 | 1 | The paper describes an in vivo pharmacokinetic study of garlic oil (specifically its metabolites DATS and DADS) in rats, but the abstract only provides qualitative descriptions ("rapid") rather than specific numeric PK parameter values (CL, V, t1/2, etc.). |
| popPK | Yeh_2021 | irrelevant | 0 | 0 | The study is an in silico molecular docking investigation of organosulfur compounds from garlic (Allium sativum) as therapeutic candidates for lung cancer, not a pharmacokinetic study of garlic oil. |
| PGx | Zeng_2009 | not_relevant | 0 | 0 | The paper reports the pharmacological effects of garlic oil on CYP enzymes in mice, not the pharmacogenomic effect of a gene variant on the PK/PD of garlic oil. |
| PGx | Zhang_2013 | not_relevant | 0 | 0 | The study investigates the protective effect of garlic oil on NDEA-induced liver cancer by modulating enzymes in animal models; it does not report a pharmacogenomic effect (genotype-dependent change) on the PK/PD parameters of garlic oil. |
| popPK | Zhou_2008 | irrelevant | 1 | 0 | The study investigates the pharmacokinetics of Scutellaria baicalensis (baicalin) in rats with garlic acting as a co-administered interfering agent, not garlic oil itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgarlic_oil%5D&amp;body=Drug%3A%20garlic_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_garlic_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
