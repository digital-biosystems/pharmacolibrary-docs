<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Tuberculin purified protein derivative&quot;}]"></div>

# Tuberculin purified protein derivative

- **generic name:** Tuberculin purified protein derivative
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11601](https://go.drugbank.com/drugs/DB11601) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Tuberculin">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Geiger_2009_proliferation](drugs/drug_tuberculin_purified_protein_derivative/pd_Geiger_2009_proliferation.md) | proliferation ← PPD · direct sigmoid Emax (Hill) effect | — | Geiger R et al., Human naive and memory CD4+ T cell repe…, The Journal of experimental… (2009) | [10.1084/jem.20090504](https://doi.org/10.1084/jem.20090504) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 06:38 | 6:49 | 0/0/0 | 1/0/0 | 0/0/0 | 219,239/14,535 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 378 matched, 94 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdelgadir_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of AMB-FUBINACA in rats, not tuberculin purified protein derivative. |
| popPK | Abuchowski_1981 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of PEG-GA, and tuberculin is only used as a skin test antigen for immunosuppression assessment, not as the subject drug for PK modeling. |
| popPK | Achdiat_2022 | irrelevant | 0 | 0 | The paper is a clinical case report on the efficacy of intralesional PPD for treating warts and contains no pharmacokinetic data, models, or quantitative disposition parameters. |
| popPK | Achdiat_2026 | irrelevant | 0 | 0 | The study focuses on the immunological effects (cytokine expression) of TPPD, not its pharmacokinetic disposition parameters. |
| popPK | Ahmed_2020 | irrelevant | 0 | 0 | The paper is a clinical efficacy study for treating warts and does not report any pharmacokinetic parameters for tuberculin PPD. |
| popPK | Awad_2023 | irrelevant | 0 | 0 | The paper is a clinical efficacy trial for wart treatment, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Bhalala_2021 | irrelevant | 0 | 0 | The study focuses on the clinical efficacy of intralesional PPD for wart treatment and does not report any pharmacokinetic parameters or disposition data. |
| popPK | Biering-Sørensen_2015 | irrelevant | 0 | 0 | The paper describes an immunological study on BCG vaccine and PPD response variability, containing no pharmacokinetic data or parameters for tuberculin. |
| popPK | Buddy_2022 | irrelevant | 0 | 0 | The paper is a clinical safety and immunogenicity study for a *Bordetella pertussis* vaccine, where 'tuberculin syringe' refers to the delivery device, not the drug tuberculin (PPD), and no PK parameters are reported. |
| popPK | Calderwood_2021 | irrelevant | 0 | 0 | The paper is a systematic review of tuberculosis sputum conversion dynamics and does not report pharmacokinetic parameters for tuberculin_purified_protein_derivative. |
| popPK | Chang_2024 | irrelevant | 0 | 0 | The paper is a systematic review of immunotherapy for warts where purified protein derivative is only a comparator agent, not a subject for PK analysis. |
| popPK | Chaudhary_2023 | irrelevant | 0 | 0 | The study evaluates PPD as a therapeutic immunotherapeutic agent for warts, not as a subject of pharmacokinetic analysis, and no PK parameters are reported. |
| popPK | Choudhary_2024 | irrelevant | 0 | 0 | The study investigates clinical outcomes of immunomodulatory therapy in patients with tuberculin skin test reactivity, not the pharmacokinetics of tuberculin_purified_protein_derivative. |
| popPK | Deng_2010 | irrelevant | 0 | 0 | The study evaluates the immunogenicity of a recombinant BCG strain in mice and uses tuberculin (PPD) as a stimulus for T-cell assays, not as a subject for pharmacokinetic analysis. |
| popPK | Dill-McFarland_2024 | irrelevant | 0 | 0 | The study investigates host epigenetic profiles and lipid metabolism in response to Mycobacterium tuberculosis exposure, not the pharmacokinetics of tuberculin purified protein derivative. |
| popPK | Elsayed_2021 | irrelevant | 0 | 0 | The study is a clinical efficacy trial for treating plantar warts using tuberculin PPD as a therapeutic agent, reporting no pharmacokinetic parameters such as clearance or volume. |
| popPK | Emery_2021 | irrelevant | 0 | 0 | The paper is an epidemiological study using tuberculin-skin-test reversion to model Mycobacterium tuberculosis clearance, not a pharmacokinetic study of the drug tuberculin purified protein derivative. |
| popPK | Fawzy_2020 | irrelevant | 0 | 0 | The study focuses on the clinical efficacy and safety of PPD as a therapeutic agent for warts, not on its pharmacokinetic parameters. |
| popPK | Fields_2020 | irrelevant | 0 | 0 | This is a clinical review of immunotherapy efficacy for warts, containing no pharmacokinetic modeling or disposition parameters for tuberculin PPD. |
| popPK | Fiser_1973 | irrelevant | 0 | 0 | The paper studies immune responses to tuberculin antigen in monkeys and is not a pharmacokinetic study of the drug tuberculin. |
| popPK | Foster-Chang_2014 | irrelevant | 0 | 0 | The paper describes a diagnostic screening program for tuberculosis infection using tuberculin skin test (TST) and interferon-gamma release assays (IGRA); it contains no pharmacokinetic parameters for purified protein derivative. |
| popPK | Freise_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fentanyl in dogs, not tuberculin_purified_protein_derivative. |
| popPK | GAUTHIER_1963 | irrelevant | 0 | 0 | no_text gate: only 127 chars of text extracted (&lt; 400) |
| popPK | Geiger_2009 | irrelevant | 0 | 0 | The paper analyzes T cell repertoires and immunology, using purified protein derivative (PPD) only as an antigen stimulus, not as a drug for pharmacokinetic modeling. |
| popPK | Ghafoor_2026 | irrelevant | 0 | 0 | The study is a clinical trial comparing the efficacy of PPD and vitamin D3 for treating warts, containing no pharmacokinetic data or disposition parameters. |
| popPK | Gonzalez-Rothi_1998 | irrelevant | 0 | 0 | The paper is a review of tuberculosis biology and diagnosis (including tuberculin skin testing) but does not report pharmacokinetic parameters for the drug tuberculin purified protein derivative. |
| popPK | Gorak-Stolinska_2006 | irrelevant | 0 | 0 | The study reports immunogenicity (IFN-gamma, DTH) and reactogenicity (scar size) for BCG vaccines, not pharmacokinetic parameters for tuberculin PPD. |
| popPK | Hill_2007 | irrelevant | 0 | 0 | The paper describes the diagnostic performance of an ELISPOT test for TB infection, not the pharmacokinetics of purified protein derivative. |
| popPK | Hochberg_2016 | irrelevant | 0 | 0 | The paper is a diagnostic study evaluating Tuberculin Skin Test (TST) and T-SPOT.TB results in a clinical population, not a pharmacokinetic study of tuberculin purified protein derivative. |
| popPK | Hunneyball_1978 | irrelevant | 0 | 0 | The paper studies the immunological effects of D-penicillamine in rabbits, using tuberculin PPD only as a diagnostic agent for hypersensitivity, not as a subject drug for PK analysis. |
| popPK | Kaewseekhao_2020 | irrelevant | 0 | 0 | The study is a diagnostic investigation using Raman spectroscopy to detect tuberculosis and does not report pharmacokinetic parameters for tuberculin purified protein derivative. |
| popPK | Kaimal_2020 | irrelevant | 0 | 0 | The study is a clinical trial assessing the therapeutic efficacy of PPD for treating warts and does not report any pharmacokinetic disposition parameters. |
| popPK | Khattab_2020 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of PPD for treating a viral skin infection, not a pharmacokinetic study measuring drug disposition parameters. |
| popPK | Kroon_2018 | irrelevant | 0 | 0 | The paper is a review of neutrophil-mediated immunity in tuberculosis and does not report pharmacokinetic parameters for tuberculin purified protein derivative. |
| popPK | Kucharczyk_2025 | irrelevant | 0 | 0 | The paper is a review of intralesional immunotherapy for warts where PPD is used as a diagnostic/immunotherapeutic agent, not a pharmacokinetic study of the drug's disposition. |
| popPK | Landi_1974 | irrelevant | 2 | 1 | The study measures local retention/clearance in skin test sites of animals rather than systemic population pharmacokinetic parameters (CL, V, Q) in humans or standard preclinical models. |
| popPK | Li_2011 | irrelevant | 0 | 0 | The study investigates the immunogenicity and protective efficacy of tuberculosis vaccines in mice and does not report pharmacokinetic parameters for PPD. |
| popPK | Meermeier_2018 | irrelevant | 0 | 0 | The paper discusses the immunological mechanisms of tuberculosis clearance and the diagnostic interpretation of tuberculin skin tests, rather than the pharmacokinetic disposition of tuberculin purified protein derivative. |
| popPK | Milante_2019 | irrelevant | 0 | 0 | The study focuses on the clinical efficacy and safety of PPD as a therapeutic agent for warts, with no reporting of pharmacokinetic parameters. |
| popPK | Mohammed_2021 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of PPD for warts, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Mohta_2022 | irrelevant | 0 | 0 | The paper is a clinical efficacy study of PPD for warts and does not report any pharmacokinetic parameters or quantitative disposition data. |
| popPK | Moos_2006 | irrelevant | 0 | 0 | The paper is an immunological study on Whipple's disease that uses tuberculin only as a diagnostic antigen/comparator, not as a drug for pharmacokinetic modeling. |
| popPK | Mortier_2014 | irrelevant | 0 | 0 | This is an immunological study measuring IFN-gamma release as a diagnostic marker in calves, not a pharmacokinetic study of tuberculin (PPD) disposition parameters. |
| popPK | Mubeen_2025 | irrelevant | 0 | 0 | The study focuses on immunological phenotypes (monocyte subsets and cytokines) related to tuberculosis resistance, not the pharmacokinetics of tuberculin purified protein derivative. |
| popPK | Mussi-Pinhata_1993 | irrelevant | 0 | 0 | The study reports immunological responses (skin test size, hypersensitivity rates) to BCG and PPD, not the pharmacokinetic disposition parameters (clearance, volume, half-life) of PPD. |
| popPK | Mustafa_2002 | irrelevant | 0 | 0 | The study is an immunological investigation of antigen reactivity in cattle, not a pharmacokinetic study of tuberculin PPD, and no PK parameters are reported. |
| popPK | Nakano_2006 | irrelevant | 0 | 0 | The paper describes an immunological study on dendritic cell vaccines in mice, not a pharmacokinetic study of tuberculin purified protein derivative. |
| popPK | Nofal_2021 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of PPD for warts and contains no pharmacokinetic parameters. |
| popPK | Nofal_2022 | irrelevant | 0 | 0 | The study is a clinical trial assessing the therapeutic efficacy of PPD as an immunotherapy for warts, not a pharmacokinetic study measuring disposition parameters. |
| popPK | Nofal_2022_2 | irrelevant | 0 | 0 | The study investigates the clinical efficacy of PPD as an immunotherapy for warts and does not report any pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Paetkau_1980 | irrelevant | 0 | 0 | The paper discusses the role of Interleukin-2 in T-cell responses where PPD is used as an antigen in an immunological assay, not as a subject of pharmacokinetic analysis. |
| popPK | Pekas_1996 | irrelevant | 0 | 0 | The paper is an immunology study using tuberculin purified protein derivative (PPD) as an immunogenic carrier protein, not a pharmacokinetic study of PPD as a drug. |
| popPK | Peters_2025 | irrelevant | 0 | 0 | The paper is an immunology study on BCG vaccination in rhesus macaques and does not report any pharmacokinetic parameters for tuberculin purified protein derivative. |
| popPK | Rajagopalan_2000 | irrelevant | 0 | 0 | The paper is a clinical review of tuberculosis epidemiology and management in the elderly, containing no pharmacokinetic data for tuberculin. |
| popPK | Richerson_1978 | irrelevant | 0 | 0 | The study is a pathological/toxicological investigation of lung disease in rabbits using tuberculin as an immunogen, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Rubinstein_1995 | irrelevant | 0 | 0 | The study is a vaccine immunogenicity trial using PPD as a carrier/conjugate, not a pharmacokinetic study of PPD as a drug, and reports no PK parameters. |
| popPK | Rutnin_2023 | irrelevant | 0 | 0 | The paper is a clinical trial comparing the efficacy of PPD and MMR for wart treatment, containing no pharmacokinetic data. |
| popPK | Schlievert_1983 | irrelevant | 0 | 0 | The paper studies immunological effects of staphylococcal exotoxin C and mentions purified protein derivative only in the context of skin reactivity, not pharmacokinetics. |
| popPK | Schwalb_2023 | irrelevant | 0 | 0 | The paper models Mycobacterium tuberculosis epidemiology and immunoreactivity (TST/IGRA) reversion, not the pharmacokinetics of purified protein derivative. |
| popPK | Shaheen_2015 | irrelevant | 0 | 0 | The study investigates the clinical efficacy and immunological effects of PPD in treating warts, not its pharmacokinetic disposition parameters. |
| popPK | Shin_1992 | irrelevant | 0 | 0 | The study uses tuberculin PPD as an immunological agent to induce a cholestasis model in guinea pigs and does not report pharmacokinetic parameters for PPD. |
| popPK | Shinomiya_1986 | irrelevant | 0 | 0 | The paper is an immunological study in mice and does not report pharmacokinetic parameters for tuberculin purified protein derivative. |
| popPK | Shrestha_2023 | irrelevant | 0 | 0 | The study evaluates clinical efficacy and safety for treating warts, not pharmacokinetic parameters. |
| popPK | Singhal_2012 | irrelevant | 0 | 0 | The paper describes a clinical case of lichen scrofulosorum and mentions a tuberculin reaction but contains no pharmacokinetic data or quantitative disposition parameters for purified protein derivative. |
| popPK | Soboslay_1994 | irrelevant | 0 | 0 | The paper studies immune responses to Onchocerca volvulus and uses PPD only as a non-specific co-stimulant/control, not as the subject drug for pharmacokinetic analysis. |
| popPK | Stanford_2004 | irrelevant | 0 | 0 | The paper is a review of immunotherapy clinical trials for tuberculosis using Mycobacterium vaccae and does not report pharmacokinetic parameters for tuberculin purified protein derivative. |
| popPK | Tawfik_2022 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the therapeutic efficacy of intralesional PPD for genital warts, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Tukvadze_2016 | irrelevant | 0 | 0 | The paper studies the immunogenicity of a food supplement (Nyaditum resae) and uses PPD only as an immunological probe/diagnostic, reporting no pharmacokinetic parameters for PPD. |
| popPK | Verrall_2014 | irrelevant | 0 | 0 | The paper is a review of immune mechanisms in tuberculosis infection and does not report pharmacokinetic parameters for tuberculin purified protein derivative. |
| popPK | Villarino_2000 | irrelevant | 0 | 0 | The paper describes a clinical comparison of tuberculin skin test immunogenicity and specificity, not a pharmacokinetic study of disposition parameters. |
| popPK | Von_2009 | irrelevant | 0 | 0 | The paper is an immunogenicity and tolerability study of a tuberculosis vaccine, not a pharmacokinetic study of tuberculin purified protein derivative as a drug. |
| popPK | Vos_1979 | irrelevant | 0 | 0 | The study investigates the immunological effects of hexachlorobenzene in rats and uses tuberculin only as an antigen for a cell-mediated immunity test, providing no pharmacokinetic parameters for tuberculin. |
| popPK | Wan_2021 | irrelevant | 0 | 0 | The study reports clinical efficacy and safety data for wart treatment using tuberculin as an immunotherapeutic agent, not pharmacokinetic parameters. |
| popPK | Weir_2008 | irrelevant | 0 | 0 | The study assesses immunological responses (IFN-gamma) to antigens and does not report pharmacokinetic parameters for purified protein derivative. |
| popPK | Wells_2020 | irrelevant | 0 | 0 | The paper is a clinical review of intralesional immunotherapy for molluscum contagiosum where tuberculin purified protein derivative is used as a therapeutic agent, not a pharmacokinetic study. |
| popPK | Whelan_2009 | irrelevant | 0 | 0 | The study measures immunogenicity (IFN-γ ELISpot responses) using PPD as an antigen, not the pharmacokinetic disposition parameters (CL, V, etc.) of PPD as a drug. |
| popPK | Xu_2012 | irrelevant | 0 | 0 | The study evaluates the serodiagnostic efficacy and immunogenicity of a fusion protein using PPD only as a comparator/diagnostic agent, reporting no pharmacokinetic parameters for PPD. |
| popPK | Yang_2011 | irrelevant | 0 | 0 | The paper is an immunology study on a BCG vaccine in mice where tuberculin purified protein derivative is used only as a diagnostic stimulant, with no pharmacokinetic parameters reported. |
| popPK | Zaky_2024 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the therapeutic efficacy of PPD for molluscum contagiosum, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper describes the immunological properties and diagnostic use of a recombinant peptide, not the pharmacokinetics of tuberculin PPD. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btuberculin_purified_protein_derivative%5D&amp;body=Drug%3A%20tuberculin_purified_protein_derivative%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tuberculin_purified_protein_derivative%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
