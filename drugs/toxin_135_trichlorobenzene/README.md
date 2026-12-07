<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;1,3,5-Trichlorobenzene&quot;}]"></div>

# 1,3,5-Trichlorobenzene

- **generic name:** 1,3,5-Trichlorobenzene
- **T3DB:** [T3D0784](http://www.t3db.ca/toxins/T3D0784) · **DrugBank:** [DB03836](https://go.drugbank.com/drugs/DB03836) · **PubChem:** [CID 7950](https://pubchem.ncbi.nlm.nih.gov/compound/7950)
- **groups:** experimental

## About

1,3,5-Trichlorobenzene is an organochloride aromatic compound and one of the three isomeric forms of trichlorobenzene. Trichlorobenzene is used as a solvent.

- **Category:** Pesticide, Industrial/Workplace Toxin, Synthetic Toxin
- **Route of exposure:** inhalation, oral, dermal
- **Sources and uses:** Trichlorobenzene is used as a solvent in chemical manufacturing, as well as in dyes, dielectric fluid, synthetic transformer oils, lubricants, heat-transfer medium, and insecticides.
- **Mechanism of toxicity:** Trichlorobenzene may uncouple mitochondrial oxidative phosphorylation, inducing potassium ion release and inhibiting respiratory control. It's metabolites may covalently bind to cellular proteins and alkylate DNA.
- **Health effects:** High levels of trichlorobenzene may damage the liver, kidney, and thyroid.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0784">T3DB T3D0784</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 108-70-3 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:49916">ChEBI 49916</a></small></p>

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
| 2026-12-06 01:49 | 7:27 | 0/0/0 | 0/0/0 | 0/0/0 | 163,525/5,283 | einfracz / qwen3.8-27b | 17 | 3/14 | 17/0 | 0 |

## Coverage

- **PubMed hits:** 37 matched, 37 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gon_2021.pdf` | Gon Y et al., Long-term outcomes of refractory Takaya…, Modern rheumatology (2021) | pgx | 5 | [10.1080/14397595.2020.1800560](https://doi.org/10.1080/14397595.2020.1800560) | [32700985](https://www.ncbi.nlm.nih.gov/pubmed/32700985) | metadata signals extractable PGX data (HLA-B*52) |

<sub>queue written 2026-12-06 01:49 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdel-Hamid_1981 | irrelevant | 0 | 0 | The paper studies 3,4,3',4'-tetrachlorobiphenyl (TCB), not 135_trichlorobenzene. |
| popPK | Ali_1988 | irrelevant | 0 | 0 | The paper concerns the radioiodination of tyramine cellobiose for antibody labeling and does not report toxicokinetic parameters for 135_trichlorobenzene. |
| popPK | Ali_1990 | irrelevant | 0 | 0 | The paper discusses the radioiodination of antibodies for tumor retention in mice and does not involve 1,3,5-trichlorobenzene or its toxicokinetics. |
| popPK | Ali_2026 | irrelevant | 0 | 0 | The paper discusses a bispecific antibody for multiple myeloma and contains no data for trichlorobenzene. |
| popPK | An_2024 | irrelevant | 0 | 0 | The paper investigates the toxicity of aflatoxin B1 and tebuconazole in zebrafish and does not mention or study 1,3,5-trichlorobenzene. |
| popPK | Arenas_2021 | irrelevant | 0 | 0 | The paper describes cancer cell resistance mechanisms to immunotherapy (TCBs/CARs) and does not report any toxicokinetic parameters for 135_trichlorobenzene. |
| PGx | Badary_2021 | not_relevant | 0 | 0 | The paper reviews pharmacogenomics of drugs for COVID-19 and does not mention 135_trichlorobenzene. |
| PGx | Cañete_2017 | not_relevant | 0 | 0 | The paper reviews the safety of biological therapies for rheumatoid arthritis and does not mention trichlorobenzene or specific pharmacogenomic effects on its PK/PD parameters. |
| popPK | Clevenger_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tetrachlorobiphenyls (2,2',5,5'-TCB and 3,3',4,4'-TCB), not 135_trichlorobenzene. |
| popPK | Deng_2026 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of T-cell bispecific antibodies in cancer and does not contain any data or parameters for 135_trichlorobenzene. |
| popPK | Eigenmann_2021 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of T-cell bispecific antibodies (cibisatamab and CEACAM5-TCB) in humanized mice, not trichlorobenzene. |
| popPK | Gambaro_2016 | irrelevant | 0 | 0 | The paper investigates bilirubin oxidation by cytochrome P450 enzymes in rat brain cells; 135_trichlorobenzene (1,2,3-trichlorobenzene) is not the subject substance, and the text mentions tetrachlorobiphenyl, not trichlorobenzene. |
| popPK | Genovese_2014 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of olokizumab (a monoclonal antibody) and does not contain any data for 135_trichlorobenzene. |
| PGx | Gon_2021 | not_relevant | 0 | 0 | The paper discusses Takayasu arteritis treatment with biologics and does not mention trichlorobenzene or its pharmacokinetics. |
| PGx | Güneş_2020 | not_relevant | 0 | 0 | The paper is a case report on a drug-drug interaction (Tocilizumab and Warfarin) and does not discuss the compound 135_trichlorobenzene or pharmacogenomic effects. |
| popPK | Higuma_1986 | irrelevant | 0 | 0 | The paper reports on thallium-201 for cardiac imaging and contains no data for 135-trichlorobenzene. |
| PGx | Injinari_2024 | not_relevant | 0 | 0 | The paper studies tocilizumab, not 135_trichlorobenzene. |
| popPK | Ji_2026 | irrelevant | 0 | 0 | The paper investigates UGT1A1 genotypes and neonatal hyperbilirubinemia and does not contain any data for 135-trichlorobenzene. |
| PGx | Kim_2012 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions involving tocilizumab and CYP enzymes, but does not mention 135_trichlorobenzene or its pharmacokinetics. |
| PGx | Luxembourger_2019 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on Tocilizumab, not trichlorobenzene. |
| PGx | Maldonado-Montoro_2016 | not_relevant | 0 | 0 | The paper investigates tocilizumab response in rheumatoid arthritis, which is a different drug from 135_trichlorobenzene. |
| popPK | McKim_1983 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for tetrachlorobiphenyl, not 135_trichlorobenzene. |
| popPK | Minson_2021 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of the antibody drug glofitamab, which is unrelated to the toxicokinetics of 1,2,3-trichlorobenzene. |
| popPK | Opolka-Hoffmann_2026 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics and clearance of immune complexes involving a monoclonal antibody (TYRP1-TCB), not the toxicokinetic parameters of 135-trichlorobenzene. |
| PGx | Orabona_2018 | not_relevant | 0 | 0 | The paper discusses IDO1 deficiency in juvenile diabetes and does not mention trichlorobenzene or any pharmacokinetic/pharmacodynamic parameters for it. |
| popPK | Packham_1981 | irrelevant | 0 | 0 | The paper studies the perturbation of lipid membranes by 1,3,5-trichlorobenzene using differential scanning calorimetry, which is a biophysical/physicochemical property, not a toxicokinetic parameter (half-life, clearance, partition coefficient in vivo, etc.). |
| popPK | Pan_2022 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and efficacy of a bispecific antibody (TF-TCB) for cancer immunotherapy and contains no data regarding trichlorobenzene. |
| popPK | Simpson_2019 | irrelevant | 0 | 0 | The paper discusses biologic drugs for rheumatoid arthritis and contains no toxicokinetic data for 135_trichlorobenzene. |
| popPK | Sklar_1982 | irrelevant | 0 | 0 | The paper investigates thallium kinetics in coronary artery disease and does not mention 135_trichlorobenzene. |
| popPK | Spreafico_2024 | irrelevant | 0 | 0 | The paper reports the pharmacokinetics of a T-cell engager antibody (TYRP1-TCB) in humans, not the toxicokinetics of 135_trichlorobenzene. |
| popPK | Susilo_2025 | irrelevant | 0 | 0 | The paper describes a PBPK model for T-cell engaging bispecific antibodies in mice and does not contain any data or parameters for 1,3,5-trichlorobenzene. |
| popPK | Van_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of monoclonal antibodies (EGFRvIII-TCB, etc.), not the chemical substance 1,3,5-trichlorobenzene. |
| popPK | Whittle_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for an EGFRvIII x CD3 T cell bispecific antibody, not for 135_trichlorobenzene. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for tocilizumab (an anti-IL-6 antibody), not 135-trichlorobenzene. |
| popPK | Zhang_2017 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of tocilizumab, a monoclonal antibody, and contains no data for 1,3,5-trichlorobenzene. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B135_trichlorobenzene%5D&amp;body=Drug%3A%20135_trichlorobenzene%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_135_trichlorobenzene%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
