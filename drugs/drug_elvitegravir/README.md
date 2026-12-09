<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;elvitegravir&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Elvitegravir_Barcel2016_reference&quot;,&quot;label&quot;:&quot;Barcel\u00f3_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_elvitegravir/Elvitegravir_Barcel2016_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Vegas_2025_HIV_RNA&quot;,&quot;label&quot;:&quot;Vegas_2025 \u00b7 HIV-RNA&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_elvitegravir/pd_Vegas_2025_HIV_RNA.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# elvitegravir

- **generic name:** elvitegravir
- **ATC codes:** `J05AJ02`, `J05AR09`, `J05AR18`, `J05AX11`
- **DrugBank:** [DB09101](https://go.drugbank.com/drugs/DB09101) · **PubChem:** [CID 5277135](https://pubchem.ncbi.nlm.nih.gov/compound/5277135)
- **molar mass:** 447.884 g/mol (C23H23ClFNO5) — DrugBank
- **groups:** approved, investigational

## About

Elvitegravir is an antiviral integrase inhibitor used to treat HIV infection. It is given orally as tablets. It is used in approved fixed-dose combination medications for patients with HIV.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2740966](https://www.wikidata.org/wiki/Q2740966), [Wikipedia](https://en.wikipedia.org/wiki/Elvitegravir?oldid=1358931219) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| elvitegravir | parent | 447.884 | C23H23ClFNO5 | DrugBank | [5277135](https://pubchem.ncbi.nlm.nih.gov/compound/5277135) | Barceló_2016, Barceló_2016_PAGE |

## Start here

> **Barceló_2016_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> HIV-1-infected individuals. [Run it in the simulator](drugs/drug_elvitegravir/Elvitegravir_Barcel2016_reference.md?tab=Simulation) · [record](drugs/drug_elvitegravir/Elvitegravir_Barcel2016_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Barceló_2016 · V</text><circle cx="464.9" cy="30.0" r="4" fill="#78909c"><title>Barceló_2016 · V: 61 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Barceló_2016_PAGE · V</text><circle cx="464.9" cy="46.0" r="4" fill="#ef6c00"><title>Barceló_2016_PAGE · V: 61 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Barceló_2016_reference](drugs/drug_elvitegravir/Elvitegravir_Barcel2016_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Barceló C et al., Population pharmacokinetic analysis of…, The Journal of antimicrobia… (2016) | [10.1093/jac/dkw050](https://doi.org/10.1093/jac/dkw050) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q27 — no SI value to build from</sub> | [Barceló_2016_PAGE_reference](drugs/drug_elvitegravir/Elvitegravir_Barcel2016PAGE_reference.md) | — | 1-compartment (no model) | 2 | Catalina Barceló et al., Population pharmacokinetics analysis of…, PAGE (2016) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Seki_2015_VL](drugs/drug_elvitegravir/pd_Seki_2015_VL.md) | Viral load ← elvitegravir · inhibition effect | — | Seki T et al., Effects of raltegravir or elvitegravir…, Antimicrobial agents and ch… (2015) | [10.1128/AAC.04844-14](https://doi.org/10.1128/AAC.04844-14) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 0.95).">mouse</span> | [Shiroishi-Wakatsuki_2019_HIV_1_replication_infectivity](drugs/drug_elvitegravir/pd_Shiroishi_Wakatsuki_2019_HIV_1_replication_infectivity.md) | HIV-1 replication / infectivity ← elvitegravir · inhibition effect | — | Shiroishi-Wakatsuki T et al., Discovery of 4-oxoquinolines, a new che…, Antiviral research (2019) | [10.1016/j.antiviral.2018.12.012](https://doi.org/10.1016/j.antiviral.2018.12.012) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Vegas_2025_HIV_RNA](drugs/drug_elvitegravir/pd_Vegas_2025_HIV_RNA.md) | HIV-1 RNA ← elvitegravir · disease-progression model | ▶ model + simulator | Vegas Rodriguez A et al., Integrated Population Pharmacokinetic-p…, The AAPS journal (2025) | [10.1208/s12248-025-01136-4](https://doi.org/10.1208/s12248-025-01136-4) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=elvitegravir).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP3A4` inhibitor/substrate, `UGT1A1` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate, `UGT1A1` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 18:53 | 0:58 | 2/0/0 | 3/0/0 | 0/0/0 | 20,502/6,981 | einfracz / qwen3.8-27b | 8 | 2/6 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 32 matched, 20 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 1  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Barceló_2016_PAGE.pdf` | Catalina Barceló et al., Population pharmacokinetics analysis of…, PAGE (2016) | popPK | 10 |  |  | The abstract provides clear quantitative population PK parameters (CL, V) for elvitegravir in HIV-1 infected individuals. |

<sub>queue written 2026-12-07 18:52 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bourgi_2020 | irrelevant | 0 | 0 | The study investigates weight gain in HIV patients and does not report any pharmacokinetic parameters for elvitegravir. |
| popPK | Cottrell_2013 | irrelevant | 0 | 0 | The paper is a review of dolutegravir, where elvitegravir is mentioned only as a comparator agent without specific quantitative PK parameter values provided for elvitegravir. |
| popPK | Hsu_2022 | irrelevant | 0 | 0 | The study is an observational cohort analysis of weight gain, not a pharmacokinetic study, and reports no disposition parameters for elvitegravir. |
| popPK | Isaacs_2020 | irrelevant | 0 | 0 | The study is a computational molecular modelling and docking analysis of HIV-1 integrase binding and does not report pharmacokinetic parameters for elvitegravir. |
| popPK | Li_2022 | irrelevant | 0 | 0 | This is a review of HIV reverse transcriptase inhibitors, and elvitegravir is only mentioned briefly as an integrase inhibitor for context, with no pharmacokinetic parameters reported for it. |
| popPK | OHalloran_2021 | irrelevant | 0 | 0 | The study evaluates cognitive outcomes and neuropsychological scores in HIV-positive women, not pharmacokinetic parameters. |
| popPK | Prathipati_2017 | relevant | 8 | 4 | Reports quantitative PK parameters (AUC, half-life) for elvitegravir in mice, but lacks compartmental model parameters like CL or Vd which are required for population-PK extraction. |
| popPK | Seki_2015 | irrelevant | 0 | 0 | The study is an in vitro virology/resistance study assessing the barrier to resistance for dolutegravir, with no pharmacokinetic parameters for elvitegravir reported. |
| popPK | Shiroishi-Wakatsuki_2019 | irrelevant | 0 | 0 | no_text gate: only 287 chars of text extracted (&lt; 400) |
| popPK | Thurman_2023 | relevant | 5 | 2 | The study reports qualitative PK profiles (concentrations over time) for elvitegravir but does not provide quantitative disposition parameters (CL, V) or a population PK model; specific numeric values are largely in supplementary material or tables not included. |
| popPK | VegasRodriguez_2025_PAGE | irrelevant | 2 | 0 | The paper focuses on viral dynamics and immune response parameters for HIV, and while it involves Elvitegravir PK, no specific numeric disposition parameters (CL, V, etc.) for Elvitegravir are reported in the text. |
| popPK | Wu_2024 | irrelevant | 0 | 0 | The paper studies weight gain and CYP2B6 genotypes in HIV patients, not the pharmacokinetic disposition parameters (CL, V, etc.) of elvitegravir. |
| popPK | Zhao_2014 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on the synthesis of new HIV integrase inhibitors, and elvitegravir is only mentioned as a comparator drug without any pharmacokinetic data. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Belvitegravir%5D&amp;body=Drug%3A%20elvitegravir%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_elvitegravir%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 18:52 UTC</sub>
