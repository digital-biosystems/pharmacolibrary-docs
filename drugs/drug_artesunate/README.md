<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;P01B&quot;,&quot;href&quot;:&quot;atc/P01B.md&quot;},{&quot;label&quot;:&quot;artesunate&quot;}]"></div>

# artesunate

- **generic name:** artesunate
- **ATC codes:** `P01BE03`, `P01BF02`, `P01BF03`, `P01BF06`
- **DrugBank:** [DB09274](https://go.drugbank.com/drugs/DB09274) · **PubChem:** [CID 6917864](https://pubchem.ncbi.nlm.nih.gov/compound/6917864)
- **molar mass:** 384.425 g/mol (C19H28O8) — DrugBank
- **groups:** approved, investigational

## About

Artesunate is an artemisinin antimalarial used to treat malaria, often in combination with other drugs. It is widely used and listed as a WHO essential medicine.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q707939](https://www.wikidata.org/wiki/Q707939), [Wikipedia](https://en.wikipedia.org/wiki/Artesunate?oldid=1382795821) (CC BY-SA 4.0), the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| artesunate (artesunic acid) | parent | 384.425 | C19H28O8 | DrugBank | [6917864](https://pubchem.ncbi.nlm.nih.gov/compound/6917864) | Kang_2024, Li_1998, Lohy_2017, Mim_2026 |
| dihydroartemisinin | metabolite | 284.352 | C15H24O5 | PubChem | [107770](https://pubchem.ncbi.nlm.nih.gov/compound/107770) | Kang_2024, Li_1998, Lohy_2017 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: CLelim[central]</sub> | [Li_1998_reference](drugs/drug_artesunate/Artesunate_Li1998_reference.md) | held back | 1-compartment general linear | 15 | Li QG et al., The pharmacokinetics and bioavailabilit…, The Journal of pharmacy and… (1998) | [10.1111/j.2042-7158.1998.tb06173.x](https://doi.org/10.1111/j.2042-7158.1998.tb06173.x) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q81 — no SI value to build from</sub> | [Lohy_2017_reference](drugs/drug_artesunate/Artesunate_Lohy2017_reference.md) | — | parent + metabolite (no model) | 5 | Lohy Das J et al., Population Pharmacokinetic and Pharmaco…, The AAPS journal (2017) | [10.1208/s12248-017-0141-1](https://doi.org/10.1208/s12248-017-0141-1) |
| <span class="pk-rf" hidden data-species="other animal" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Kang_2024_reference](drugs/drug_artesunate/Artesunate_Kang2024_reference.md) | — | parent + metabolite (no model) | 9 | Kang DW et al., Inter-Species Pharmacokinetic Modeling…, International journal of mo… (2024) | [10.3390/ijms25136998](https://doi.org/10.3390/ijms25136998) |
| <span class="pk-rf" hidden data-species="mouse" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Mim_2026_reference](drugs/drug_artesunate/Artesunate_Mim2026_reference.md) | — | 1-compartment (no model) | 4 | Mim SR et al., Pharmacokinetic and pharmacodynamic mod…, Antimicrobial agents and ch… (2026) | [10.1128/aac.01717-25](https://doi.org/10.1128/aac.01717-25) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Chotivanich_2006_EC50_EC90](drugs/drug_artesunate/pd_Chotivanich_2006_EC50_EC90.md) | oocyst formation / transmission-blocking activity ← artesunate · direct linear effect | — | Chotivanich K et al., Transmission-blocking activities of qui…, Antimicrobial agents and ch… (2006) | [10.1128/AAC.01472-05](https://doi.org/10.1128/AAC.01472-05) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Lohy_2017_Parasite_density](drugs/drug_artesunate/pd_Lohy_2017_Parasite_density.md) | Total parasite density (asexual parasite count per microliter of blood multiplied by theoretical blood volume, log-transformed) ← dihydroartemisinin (DHA) · delayed effect through an effect compartment | — | Lohy Das J et al., Population Pharmacokinetic and Pharmaco…, The AAPS journal (2017) | [10.1208/s12248-017-0141-1](https://doi.org/10.1208/s12248-017-0141-1) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhou_2021_cell_viability](drugs/drug_artesunate/pd_Zhou_2021_cell_viability.md) | Cell viability (VeroE6 cells) ← artesunate · direct sigmoid Emax (Hill) effect | — | Zhou Y et al., In vitro efficacy of artemisinin-based…, Scientific reports (2021) | [10.1038/s41598-021-93361-y](https://doi.org/10.1038/s41598-021-93361-y) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhou_2021_cell_viability_2](drugs/drug_artesunate/pd_Zhou_2021_cell_viability_2.md) | Cell viability (Huh7.5 cells) ← artesunate · direct sigmoid Emax (Hill) effect | — | Zhou Y et al., In vitro efficacy of artemisinin-based…, Scientific reports (2021) | [10.1038/s41598-021-93361-y](https://doi.org/10.1038/s41598-021-93361-y) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhou_2021_cell_viability_3](drugs/drug_artesunate/pd_Zhou_2021_cell_viability_3.md) | Cell viability (A549-hACE2 cells) ← artesunate · direct sigmoid Emax (Hill) effect | — | Zhou Y et al., In vitro efficacy of artemisinin-based…, Scientific reports (2021) | [10.1038/s41598-021-93361-y](https://doi.org/10.1038/s41598-021-93361-y) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhou_2021_residual_infectivity](drugs/drug_artesunate/pd_Zhou_2021_residual_infectivity.md) | SARS-CoV-2 infection (% residual infectivity, pretreatment assay) ← artesunate · direct sigmoid Emax (Hill) effect | — | Zhou Y et al., In vitro efficacy of artemisinin-based…, Scientific reports (2021) | [10.1038/s41598-021-93361-y](https://doi.org/10.1038/s41598-021-93361-y) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhou_2021_residual_infectivity_2](drugs/drug_artesunate/pd_Zhou_2021_residual_infectivity_2.md) | SARS-CoV-2 infection (% residual infectivity, treatment assay) ← artesunate · direct sigmoid Emax (Hill) effect | — | Zhou Y et al., In vitro efficacy of artemisinin-based…, Scientific reports (2021) | [10.1038/s41598-021-93361-y](https://doi.org/10.1038/s41598-021-93361-y) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhou_2021_residual_infectivity_3](drugs/drug_artesunate/pd_Zhou_2021_residual_infectivity_3.md) | SARS-CoV-2 infection (% residual infectivity, Huh7.5 cells) ← artesunate · direct sigmoid Emax (Hill) effect | — | Zhou Y et al., In vitro efficacy of artemisinin-based…, Scientific reports (2021) | [10.1038/s41598-021-93361-y](https://doi.org/10.1038/s41598-021-93361-y) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhou_2021_residual_infectivity_4](drugs/drug_artesunate/pd_Zhou_2021_residual_infectivity_4.md) | SARS-CoV-2 infection (% residual infectivity, A549-hACE2 cells) ← artesunate · direct sigmoid Emax (Hill) effect | — | Zhou Y et al., In vitro efficacy of artemisinin-based…, Scientific reports (2021) | [10.1038/s41598-021-93361-y](https://doi.org/10.1038/s41598-021-93361-y) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Mim_2026_parasitemia_parasite_count](drugs/drug_artesunate/pd_Mim_2026_parasitemia_parasite_count.md) | parasitemia (parasite count) ← artesunate · indirect response — drug inhibits the production of parasitemia (parasite count) | model (no simulator) | Mim SR et al., Pharmacokinetic and pharmacodynamic mod…, Antimicrobial agents and ch… (2026) | [10.1128/aac.01717-25](https://doi.org/10.1128/aac.01717-25) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 23:34 | 0:00 | 2/2/0 | 10/0/0 | 0/0/0 | 1,726/88 | einfracz / qwen3.8-27b | 10 | 1/9 | 10/0 | 0 |

## Coverage

- **PubMed hits:** 122 matched, 20 returned
- **screened:** 5  ·  **relevant:** 4
- **records:** 4  ·  extracted 0  ·  needs review 2  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `NavasBachiller_2026_PAGE.pdf` | Marina Navas Bachiller et al., Advancing Antimalarial Therapy Using PB…, PAGE (2026) | popPK | 9 |  |  | The paper develops a physiologically based biopharmaceutics model for artesunate PK, but specific quantitative parameter values (CL, V, Q, etc.) are not explicitly listed in the evidence, with only model performance metrics (AAFE) and qualitative physiological impacts provided. |

<sub>queue written 2026-12-06 23:34 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ayyoub_2015 | irrelevant | 0 | 0 | This is a population PK study of pyronaridine; artesunate is only the co-formulated partner drug, with no artesunate (or DHA) disposition parameters reported. |
| popPK | Cao_2020 | irrelevant | 2 | 0 | The study reports in vitro anti-viral efficacy (EC50) and mentions a "pharmacokinetic prediction model" to assess therapeutic potential, but it does not provide quantitative human or animal pharmacokinetic parameter values (CL, V, t1/2) for artesunate in the provided evidence. |
| PGx | Cao_2020 | not_relevant | 0 | 0 | The paper reports in vitro antiviral efficacy and pharmacokinetic predictions for artemisinins but does not mention gene variants, genotypes, or phenotypes, so there is no pharmacogenomic effect reported. |
| popPK | Chairat_2018 | irrelevant | 1 | 2 | This is a population-PK study of primaquine and carboxyprimaquine; artesunate (with pyronaridine) is only a co-administered interaction partner, and no artesunate disposition parameters are reported. |
| popPK | Chemaly_2019 | irrelevant | 0 | 0 | The study is an in vitro antiviral activity review where artesunate is only a comparator antiviral agent, with no pharmacokinetic data reported. |
| PGx | Chemaly_2019 | not_relevant | 0 | 0 | The paper is a systematic review of in vitro antiviral activity of artesunate and other drugs, reporting EC50 values against viruses, but contains no information on pharmacogenomics or how genetic variants affect the PK/PD of the drug. |
| popPK | Chotivanich_2006 | irrelevant | 0 | 0 | The study reports in vitro transmission-blocking potency (EC50/EC90) against gametocytes, not pharmacokinetic disposition parameters. |
| PGx | Chotivanich_2006 | not_relevant | 0 | 0 | The paper evaluates the in vitro transmission-blocking activity of antimalarial drugs in mosquitoes and contains no information on human pharmacokinetics or pharmacodynamics. |
| popPK | Ding_2024 | irrelevant | 0 | 0 | This is a population PK study of amodiaquine/desethylamodiaquine and piperaquine; artesunate is only a co-administered partner drug with no PK parameters reported for it. |
| popPK | Dipanjan_2017 | irrelevant | 0 | 0 | The paper is a review on antimalarial drug resistance strategies and does not report original quantitative pharmacokinetic parameter values for artesunate. |
| PGx | Dipanjan_2017 | not_relevant | 0 | 0 | The paper is a review discussing triple combination therapy and drug cycling strategies for malaria resistance, with no mention of pharmacogenomics or genetic variants affecting artesunate PK/PD. |
| popPK | Ghosh_2021 | irrelevant | 0 | 0 | The study is an in-vitro antiviral efficacy investigation (EC50, Selectivity Index) and does not report pharmacokinetic disposition parameters (CL, V, ka, t1/2) for artesunate. |
| PGx | Ghosh_2021 | not_relevant | 0 | 0 | The paper evaluates the in vitro antiviral activity of artesunate against coronaviruses and contains no information on pharmacogenomics or individual genetic variation affecting PK or PD parameters. |
| popPK | Hahn_2018 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of antiviral activity (EC50) of artesunate derivatives, not a pharmacokinetic study. |
| PGx | Hahn_2018 | not_relevant | 0 | 0 | The paper studies the antiviral activity of artesunate analogs against HCMV and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Herrmann_2022 | irrelevant | 0 | 0 | This is a medicinal chemistry/in vitro study of artesunic acid-derived hybrid compounds; no PK disposition parameters for artesunate are reported. |
| popPK | Kawuma_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dolutegravir, with artesunate serving only as a co-administered antimalarial agent, not the subject drug. |
| PGx | Kawuma_2021 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetic interaction between dolutegravir and antimalarials, but does not report any effect of gene variants or genotypes on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Kouakou_2019 | irrelevant | 1 | 0 | This is a systematic review that evaluates correlations and ratios (Cav/EC50) rather than reporting original quantitative disposition parameters (CL, V, etc.), and specific numeric PK values are not provided in the evidence. |
| PGx | Kouakou_2019 | not_relevant | 0 | 0 | The paper is a systematic review of artesunate pharmacokinetics in humans but does not report any pharmacogenomic effects or gene variant associations. |
| popPK | Li_1998 | irrelevant | 7 | 1 | The study focuses on artemisinin derivatives (dihydroartemisinin, artelinic acid, etc.) in rats, not artesunate, and while PK parameters are reported, they are for the wrong drug. |
| PGx | Li_1998 | not_relevant | 0 | 0 | The study investigates pharmacokinetics in rats but does not report on human gene variants, genotypes, or phenotypes affecting drug parameters. |
| popPK | NavasBachiller_2026_PAGE | relevant | 9 | 2 | The paper develops a physiologically based biopharmaceutics model for artesunate PK, but specific quantitative parameter values (CL, V, Q, etc.) are not explicitly listed in the evidence, with only model performance metrics (AAFE) and qualitative physiological impacts provided. |
| popPK | Pfaffendorf_2026 | irrelevant | 2 | 0 | Artesunate is only a co-administered drug; the population PK models and all numeric parameters (CL/F, V/F, ka) are for fosmidomycin and clindamycin, with no artesunate PK values reported. |
| popPK | Zhou_2021 | irrelevant | 1 | 1 | In vitro antiviral study against SARS-CoV-2; only cites Cmax values from literature, no PK disposition parameters for artesunate measured or modeled. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bartesunate%5D&amp;body=Drug%3A%20artesunate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_artesunate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 18:23 UTC</sub>
