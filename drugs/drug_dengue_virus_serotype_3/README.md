<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dengue virus serotype 3&quot;}]"></div>

# Dengue virus serotype 3

- **generic name:** Dengue virus serotype 3
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB22666](https://go.drugbank.com/drugs/DB22666) · **PubChem:** none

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
| 2026-12-14 08:57 | 3:04 | 0/0/0 | 0/0/0 | 0/0/0 | 61,235/3,263 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 24 matched, 25 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gangopadhyay_2023.pdf` | Gangopadhyay A et al., Drug repurposing against the RNA-depend…, Journal of biomolecular str… (2023) | pd | 4 | [10.1080/07391102.2022.2080764](https://doi.org/10.1080/07391102.2022.2080764) | [35642087](https://www.ncbi.nlm.nih.gov/pubmed/35642087) | metadata signals extractable PD data (IC50) |
| `de_2015.pdf` | de Sousa LR et al., Flavonoids as noncompetitive inhibitors…, Bioorganic & medicinal chem… (2015) | pd | 4 | [10.1016/j.bmc.2014.12.015](https://doi.org/10.1016/j.bmc.2014.12.015) | [25564380](https://www.ncbi.nlm.nih.gov/pubmed/25564380) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-14 08:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmadi_2025 | irrelevant | 0 | 0 | The study is an in silico molecular docking and pharmacokinetic profiling of drug candidates against the dengue virus RdRp, not a pharmacokinetic study of the virus itself. |
| PGx | Brien_2010 | not_relevant | 0 | 0 | The paper investigates antibody neutralization against viral genotypes, not the effect of human host genetic variants on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper evaluates diagnostic immunochromatographic tests for dengue fever and does not report any pharmacokinetic parameters for the virus. |
| popPK | Elong_2016 | irrelevant | 0 | 0 | The study focuses on immunology (T cell responses) and viral clearance in mice, not pharmacokinetic parameters (CL, V, etc.) for the virus. |
| popPK | Fahimi_2014 | irrelevant | 0 | 0 | The study focuses on the expression and immunogenicity of a recombinant dengue virus protein in mice, not on the pharmacokinetics of the virus itself. |
| popPK | Gangopadhyay_2023 | irrelevant | 0 | 0 | no_text gate: only 141 chars of text extracted (&lt; 400) |
| popPK | Goeyvaerts_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug mosnodenvir, not for the virus dengue_virus_serotype_3. |
| popPK | Kibria_2023 | irrelevant | 0 | 0 | The paper is an immunology study on the immunogenicity of dengue virus serotype 3 envelope protein oligomers, not a pharmacokinetic study of the virus as a drug. |
| popPK | Koraka_2007 | irrelevant | 0 | 0 | The study evaluates the efficacy and immune response of a dengue vaccine in macaques, not the pharmacokinetic disposition parameters (CL, V, etc.) of the dengue virus serotype 3 itself. |
| PGx | Masrinoul_2024 | not_relevant | 0 | 0 | The paper analyzes viral antigenic diversity and genotype shifts, not human pharmacogenomics or drug PK/PD parameters. |
| PGx | Muthanje_2022 | not_relevant | 0 | 0 | The paper describes the genomic characterization and phylogenetics of the dengue virus itself, not the pharmacogenomics of a drug's PK/PD parameters. |
| popPK | Nainggolan_2023 | irrelevant | 0 | 0 | The study investigates viral kinetics and clinical associations (plasma leakage) rather than pharmacokinetic parameters (CL, V, ka) for a drug. |
| popPK | Nantachit_2017 | irrelevant | 0 | 0 | The study is an in vitro immunology/vaccine delivery investigation focusing on dendritic cell maturation, not a pharmacokinetic study of the virus. |
| popPK | Nascimento_2013 | irrelevant | 0 | 0 | The paper focuses on immunology (T-cell epitopes) and does not report any pharmacokinetic parameters for dengue virus serotype 3. |
| popPK | Ng_2019 | irrelevant | 0 | 0 | The paper is a case report on immunology and viral clearance mechanisms, not a pharmacokinetic study, and contains no quantitative PK parameters. |
| popPK | Peng_2020 | irrelevant | 0 | 0 | The paper reports the isolation and in vitro antiviral activity of a fungal compound against dengue virus, not the pharmacokinetics of the virus itself. |
| popPK | Roney_2024 | irrelevant | 0 | 0 | The study is an in silico computational evaluation of a potential inhibitor (dithymoquinone) targeting the dengue virus NS5 protein, not a pharmacokinetic study of the dengue virus itself. |
| popPK | Tricou_2011 | irrelevant | 0 | 0 | The paper describes clinical virological kinetics (viremia/NS1 levels) rather than pharmacokinetic parameters (CL, V, ka) for a drug, and does not provide specific quantitative PK model parameters for DENV-3. |
| popPK | Tripathi_2011 | irrelevant | 0 | 0 | The paper describes the production and purification of a recombinant protein for diagnostic or prophylactic use, not a pharmacokinetic study of the virus. |
| popPK | Vats_2025 | irrelevant | 0 | 0 | The study is an in silico molecular docking analysis of potential antiviral drugs against dengue virus, not a pharmacokinetic study of the virus itself. |
| popPK | Villabona-Arenas_2013 | irrelevant | 0 | 0 | The paper is a virological/evolutionary study analyzing genetic sequences and selection pressures of DENV-3, not a pharmacokinetic study. |
| popPK | Young_2020 | irrelevant | 0 | 0 | The paper focuses on immunology and antigenic site mapping of Dengue Virus Serotype 3, not pharmacokinetic parameters. |
| popPK | da_2009 | irrelevant | 0 | 0 | The paper is an immunological study identifying B-cell epitopes on the dengue virus envelope glycoprotein, not a pharmacokinetic study. |
| popPK | de_2015 | irrelevant | 0 | 0 | The study reports in vitro enzyme inhibition kinetics (IC50, Ki, KD) for flavonoids against the Dengue virus NS2B-NS3 protease, not pharmacokinetic parameters (CL, V, etc.) for the virus itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdengue_virus_serotype_3%5D&amp;body=Drug%3A%20dengue_virus_serotype_3%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dengue_virus_serotype_3%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
