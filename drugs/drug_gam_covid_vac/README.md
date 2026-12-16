<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Gam-COVID-Vac&quot;}]"></div>

# Gam-COVID-Vac

- **generic name:** Gam-COVID-Vac
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15848](https://go.drugbank.com/drugs/DB15848) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Gam-COVID-Vac">Wikipedia</a></small></p>

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 03:35 | 26:38 | 0/0/0 | 0/0/0 | 0/0/0 | 836,971/18,455 | einfracz / qwen3.8-27b | 46 | 28/18 | 46/0 | 0 |

## Coverage

- **PubMed hits:** 151 matched, 65 returned
- **screened:** 46  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbad_2026 | irrelevant | 0 | 0 | The study reports immunological antibody kinetics (half-life of antibodies), not pharmacokinetic disposition parameters (CL, V, ka) for the vaccine drug itself. |
| popPK | Afridonova_2024 | irrelevant | 0 | 0 | The study focuses on immunological responses (antibodies and T-cells) to SARS-CoV-2 proteins, not pharmacokinetic parameters of a drug. |
| popPK | Angeles-Martinez_2024 | irrelevant | 0 | 0 | The paper is an immunological study measuring antibody levels (IgG, neutralizing antibodies) in response to vaccines, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Babamahmoodi_2021 | irrelevant | 0 | 0 | The paper reports on side effects and immunogenicity (antibody titers) of the Sputnik V vaccine, not pharmacokinetic parameters like clearance or volume. |
| popPK | Batmunkh_2023 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody titers) rather than pharmacokinetic parameters (CL, V, ka) for the vaccine. |
| popPK | Batmunkh_2024 | irrelevant | 0 | 0 | The study is an immunogenicity and reactogenicity trial of a BNT162b2 booster in participants primed with Gam-COVID-Vac, and it does not report any pharmacokinetic parameters (CL, V, ka, etc.) for Gam-COVID-Vac. |
| popPK | Batmunkh_2025 | irrelevant | 0 | 0 | The study evaluates the immunogenicity (antibody levels) and safety of a BNT162b2 booster in participants primed with Gam-COVID-Vac, but does not report any pharmacokinetic parameters (CL, V, etc.) for Gam-COVID-Vac. |
| popPK | Blanco_2022 | irrelevant | 0 | 0 | The paper reports immunogenicity (antibody titers) and safety data for the Sputnik V vaccine, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Boshku_2022 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody kinetics) rather than pharmacokinetic parameters (CL, V, ka) for the vaccine. |
| popPK | Boyko_2023 | irrelevant | 0 | 0 | The paper is an immunological study analyzing T and NK cell phenotypes after vaccination, containing no pharmacokinetic parameters. |
| popPK | Byazrova_2022 | irrelevant | 0 | 0 | The paper is an immunogenicity study measuring antibody titers (neutralizing antibodies, IgG) and does not report pharmacokinetic parameters (CL, V, ka, etc.) for the vaccine. |
| popPK | Cazzola_2021 | irrelevant | 0 | 0 | The paper is a review of the immunogenicity, efficacy, and safety of the Sputnik V vaccine, containing no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Dolzhikova_2024 | irrelevant | 0 | 0 | The paper is an immunogenicity and protective efficacy study in mice, reporting immune responses and histopathology, but contains no pharmacokinetic parameters (CL, V, ka, etc.) for the vaccine. |
| popPK | Fodor_2022 | irrelevant | 0 | 0 | The study measures immunological responses (antibody titers and T-cell activation) rather than pharmacokinetic parameters (CL, V, ka) for the vaccine. |
| popPK | Franco_2024 | irrelevant | 0 | 0 | The paper reports immunogenicity (antibody titers and neutralization) of the Sputnik V vaccine, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Garay_2024 | irrelevant | 0 | 0 | The paper reports immunogenicity data (antibody titers and neutralization assays) for SARS-CoV-2 vaccines, not pharmacokinetic parameters (CL, V, ka, etc.) for gam_covid_vac. |
| popPK | Giai_2023 | irrelevant | 0 | 0 | The paper reports immunogenicity (antibody titers and neutralization) rather than pharmacokinetic parameters (CL, V, ka) for the vaccine. |
| popPK | Jeewandara_2022 | irrelevant | 0 | 0 | The paper reports immunogenicity data (antibody titres, T-cell responses) for the Gam-COVID-Vac vaccine, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Jeewandara_2022_2 | irrelevant | 0 | 0 | The paper reports immunogenicity (antibody levels) data, not pharmacokinetic parameters (CL, V, ka, etc.) for gam_covid_vac. |
| popPK | Juárez_2024 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody titers) and adverse events, not pharmacokinetic parameters. |
| popPK | Klimek_2021 | irrelevant | 0 | 0 | The paper is a commentary on the safety and approval status of the vaccine, containing no pharmacokinetic data or quantitative disposition parameters. |
| popPK | Kostin_2022 | irrelevant | 0 | 0 | The paper describes an immunological study measuring neutralizing antibody levels (serology) in humans, not pharmacokinetic parameters (CL, V, etc.) for the vaccine. |
| popPK | Krechetov_2023 | irrelevant | 0 | 0 | The paper investigates T-cell immunity and cytokine responses to Gam-COVID-Vac, not pharmacokinetic parameters. |
| popPK | Kreuzberger_2022 | irrelevant | 0 | 0 | The paper is a scoping review of immunogenicity and clinical outcomes, not a pharmacokinetic study, and contains no PK parameters for the specified drug. |
| popPK | Krieger_2022 | irrelevant | 0 | 0 | The paper is a seroprevalence survey and a case report of Francisella infection, containing no pharmacokinetic data for gam_covid_vac. |
| popPK | Kryukov_2022 | irrelevant | 0 | 0 | The paper is a review of military medical organization and clinical outcomes (immunogenicity, treatment) for Gam-COVID-Vac, containing no pharmacokinetic parameters or models. |
| popPK | Kundro_2022 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody titres) and safety data, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Kurmangaliyeva_2025 | irrelevant | 0 | 0 | The study is an observational clinical trial assessing neurological symptoms and immune cell counts (immunology) in post-COVID patients, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Laham_2023 | irrelevant | 0 | 0 | The study assesses immunogenicity (antibody titers) of the vaccine, not pharmacokinetic parameters like clearance or volume. |
| popPK | Lakhera_2022 | irrelevant | 0 | 0 | The paper is an in-silico study of Parthenolide (a phytochemical) against SARS-CoV-2 proteins and does not report pharmacokinetic parameters for gam_covid_vac. |
| popPK | Lapa_2022 | irrelevant | 0 | 0 | The paper reports immunogenicity (neutralizing antibody titers) rather than pharmacokinetic parameters (CL, V, etc.) for the vaccine. |
| popPK | Lim_2021 | irrelevant | 0 | 0 | The paper is a review of COVID-19 vaccine candidates focusing on immunogenicity and safety, containing no pharmacokinetic parameters (CL, V, etc.) for gam_covid_vac. |
| popPK | Macchia_2022 | irrelevant | 0 | 0 | The paper reports immunogenicity (antibody levels) and safety data for COVID-19 vaccines, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Mukim_2022 | irrelevant | 0 | 0 | The paper is a review of vaccine efficacy and immunogenicity (antibody titers, T-cell responses) in India, containing no pharmacokinetic parameters (CL, V, ka) for gam_covid_vac or any other drug. |
| popPK | Najafi_2023 | irrelevant | 0 | 0 | The study evaluates immunogenicity (antibody titers) of the Sputnik V vaccine, not pharmacokinetic parameters (CL, V, etc.) for gam_covid_vac. |
| popPK | Nambasa_2025 | irrelevant | 0 | 0 | The paper is a pharmacovigilance and safety signal detection report for COVID-19 vaccines, containing no pharmacokinetic data or disposition parameters for gam_covid_vac. |
| popPK | Pascuale_2022 | irrelevant | 0 | 0 | The paper is an immunogenicity and reactogenicity study of heterologous SARS-CoV-2 vaccination schedules, reporting antibody titers and adverse events, not pharmacokinetic parameters. |
| popPK | Pavel_2021 | irrelevant | 0 | 0 | The paper describes the immunogenicity and protective efficacy of a vaccine (TURKOVAC/ERUCoV-VAC) in animal models, not the pharmacokinetic parameters of the drug gam_covid_vac. |
| popPK | Pereson_2025 | irrelevant | 0 | 0 | The paper is an immunological study assessing T-cell and antibody responses to SARS-CoV-2 vaccines, not a pharmacokinetic study. |
| popPK | Petrović_2022 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody levels) rather than pharmacokinetic parameters (CL, V, ka) for the vaccine. |
| popPK | Petrović_2022_2 | irrelevant | 0 | 0 | The study measures immunogenicity (antibody levels) rather than pharmacokinetic parameters (CL, V, etc.) for the vaccine. |
| popPK | Rojas_2023 | irrelevant | 0 | 0 | The study assesses serological/immunological response (antibodies) to SARS-CoV-2 vaccines, not pharmacokinetic parameters (CL, V, etc.) for gam_covid_vac. |
| popPK | Romero-Ibarguengoitia_2022 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody titers) and adverse events, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Rudi_2022 | irrelevant | 0 | 0 | The paper is an immunological study evaluating antibody titers and T-cell responses, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Sadat_2023 | irrelevant | 0 | 0 | The paper is a systematic review of adverse events (safety) following COVID-19 vaccination, not a pharmacokinetic study, and contains no PK parameters. |
| PGx | Savin_2025 | not_relevant | 0 | 0 | The paper describes a diagnostic skin test for T-cell immunity and does not report any pharmacogenomic effects on the PK or PD parameters of the vaccine. |
| popPK | Sereejav_2023 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody titers) rather than pharmacokinetic parameters (CL, V, ka) for the vaccine. |
| popPK | Stoma_2023 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody titers) and reactogenicity, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Szebeni_2022 | irrelevant | 0 | 0 | The paper is an immunogenicity study measuring antibody and T-cell responses, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Tomas-Grau_2022 | irrelevant | 0 | 0 | The paper reports immunogenicity (antibody titers) data, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Tukhvatulin_2022 | irrelevant | 0 | 0 | The paper is an immunogenicity and efficacy study of the Gam-COVID-Vac vaccine in mice and non-human primates, reporting antibody titers and immune cell responses rather than pharmacokinetic disposition parameters (CL, V, ka). |
| popPK | Tukhvatulin_2023 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the immunogenicity and safety of the Sputnik V vaccine, reporting antibody titers and adverse events, but contains no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Tukhvatulin_2025 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody titers, avidity, neutralization) rather than pharmacokinetic parameters (CL, V, ka) for the vaccine. |
| popPK | Upreti_2022 | irrelevant | 0 | 0 | The paper is a review of immunological responses to SARS-CoV-2 and vaccines, containing no pharmacokinetic parameters (CL, V, etc.) for gam_covid_vac. |
| popPK | Varese_2022 | irrelevant | 0 | 0 | The paper describes an immunological response (antibody titers) to a vaccine and infection, not pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Yegorov_2022 | irrelevant | 0 | 0 | The paper is an immunogenicity and reactogenicity study of the Sputnik-V vaccine, reporting antibody titers and adverse events, but contains no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | unknown_2021 | irrelevant | 0 | 0 | no_text gate: only 24 chars of text extracted (&lt; 400) |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgam_covid_vac%5D&amp;body=Drug%3A%20gam_covid_vac%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gam_covid_vac%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
