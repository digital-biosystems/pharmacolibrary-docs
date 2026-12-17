<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dihydro-alpha-ergocryptine&quot;}]"></div>

# Dihydro-alpha-ergocryptine

- **generic name:** Dihydro-alpha-ergocryptine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11274](https://go.drugbank.com/drugs/DB11274) · **PubChem:** none
- **molar mass:** 577.726 g/mol (C32H43N5O5) — DrugBank

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| alpha-dihydroergocriptine | parent | 577.726 | C32H43N5O5 | DrugBank | — | Coppi_1995 |
| dihydro_alpha_ergocryptine | metabolite | 577.726 | C32H43N5O5 | DrugBank | — | Coppi_1995 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Coppi_1995_reference](drugs/drug_dihydro_alpha_ergocryptine/DihydroAlphaErgocryptine_Coppi1995_reference.md) | — | 1-compartment (no model) | 5 | Coppi G et al., Pharmacokinetics of alpha-dihydroergocr…, Biopharmaceutics & drug dis… (1995) | [10.1002/bdd.2510160409](https://doi.org/10.1002/bdd.2510160409) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 11:07 | 5:58 | 1/0/0 | 0/0/0 | 0/0/0 | 42,004/7,033 | einfracz / kimi-k3.1-pro | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 20 matched, 20 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_7 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Coppi_1995.pdf` | Coppi G et al., Pharmacokinetics of alpha-dihydroergocr…, Biopharmaceutics & drug dis… (1995) | popPK | 9 | [10.1002/bdd.2510160409](https://doi.org/10.1002/bdd.2510160409) | [7548782](https://pubmed.ncbi.nlm.nih.gov/7548782) | Rat PK study of alpha-dihydroergocriptine with a three-compartment model and numeric half-lives and bioavailability, but no clearance or volume values are given in the evidence. |
| `Grognet_1991.pdf` | Grognet JM et al., Pharmacokinetics of alpha-dihydroergocr…, Arzneimittel-Forschung (1991) | popPK | 9 |  | [1772454](https://pubmed.ncbi.nlm.nih.gov/1772454) | Rat IV/oral PK study with a 3-compartment model and numeric half-lives, but no clearance, volume, or rate-constant values are provided in the evidence. |
| `Ronca_1996.pdf` | Ronca F et al., Pharmacokinetic and Metabolism Study in…, American journal of therape… (1996) | popPK | 9 | [10.1097/00045391-199608000-00002](https://doi.org/10.1097/00045391-199608000-00002) | [11862290](https://pubmed.ncbi.nlm.nih.gov/11862290) | Human oral PK study of tritiated alpha-dihydroergocryptine reporting numeric absorption, distribution and elimination rate constants, though CL and Vd are only discussed qualitatively and measurements are of total radioactivity. |
| `Althaus_2001.pdf` | Althaus M et al., Plasma and urine pharmacokinetics of th…, International journal of cl… (2001) | popPK | 6 | [10.5414/cpp39067](https://doi.org/10.5414/cpp39067) | [11270804](https://pubmed.ncbi.nlm.nih.gov/11270804) | Human PK study of alpha-dihydroergocryptine with numeric Cmax/AUC values, but no compartmental/population-PK parameters (CL, V, Q, ka) are given in the evidence. |
| `de_2003.pdf` | de Mey C et al., Single dose pharmacokinetics of alpha-d…, Arzneimittel-Forschung (2003) | popPK | 6 | [10.1055/s-0031-1299827](https://doi.org/10.1055/s-0031-1299827) | [14677372](https://pubmed.ncbi.nlm.nih.gov/14677372) | Human single-dose PK study of alpha-dihydroergocryptine in renal impairment, but the evidence provides only relative Cmax/AUC and urinary-excretion ratios, not numeric clearance, volume, ka, Q, or compartmental/population-PK parameter values. |
| `Schran_1988.pdf` | Schran HF et al., Pharmacokinetics and bioavailability of…, Biopharmaceutics & drug dis… (1988) | popPK | 5 | [10.1002/bod.2510090404](https://doi.org/10.1002/bod.2510090404) | [3207855](https://pubmed.ncbi.nlm.nih.gov/3207855) | Human PK study of ergoloid mesylates (which contain dihydro-alpha-ergocryptine) with some numeric values (half-life, tmax, Cmax), but no compartmental/population-PK parameters like CL or V, and values are for the mixture rather than the specific component. |
| `de_2001.pdf` | de Mey C et al., Erythromycin increases plasma concentra…, Clinical pharmacology and t… (2001) | pgx | 7 | [10.1067/mcp.2001.117286](https://doi.org/10.1067/mcp.2001.117286) | [11503008](https://www.ncbi.nlm.nih.gov/pubmed/11503008) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-16 11:05 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Althaus_2000 | not_relevant | 2 | 3 | In vitro CYP3A4 identification of DHEC metabolism, not a pharmacogenomic genotype/phenotype effect on a PK/PD parameter. |
| popPK | Althaus_2001 | relevant | 6 | 3 | Human PK study of alpha-dihydroergocryptine with numeric Cmax/AUC values, but no compartmental/population-PK parameters (CL, V, Q, ka) are given in the evidence. |
| popPK | Bicalho_2008 | irrelevant | 3 | 2 | Only single-volunteer Cmax values for dihydroergotoxine components and metabolites are reported, with no clearance, volume, or compartmental/population-PK parameters for dihydro-alpha-ergocryptine. |
| popPK | Grognet_1991 | relevant | 9 | 4 | Rat IV/oral PK study with a 3-compartment model and numeric half-lives, but no clearance, volume, or rate-constant values are provided in the evidence. |
| popPK | Lu_2006 | irrelevant | 0 | 0 | The study examines ticlopidine pharmacokinetics with ergoloid mesylates as a coadministered interaction agent, not dihydro-alpha-ergocryptine disposition parameters. |
| popPK | Minea_2001 | irrelevant | 2 | 1 | Dihydro-alpha-ergocryptine is only a co-administered interaction agent; the reported pharmacokinetic values concern levodopa, not DHEC disposition parameters. |
| popPK | Retzow_2000 | irrelevant | 1 | 0 | DHEC is only a co-administered interaction agent; all reported pharmacokinetic values are for digoxin, with no DHEC disposition parameters. |
| popPK | Schran_1988 | relevant | 5 | 3 | Human PK study of ergoloid mesylates (which contain dihydro-alpha-ergocryptine) with some numeric values (half-life, tmax, Cmax), but no compartmental/population-PK parameters like CL or V, and values are for the mixture rather than the specific component. |
| popPK | Sharaf_2016 | irrelevant | 4 | 0 | Bioanalytical LC-MS/MS validation for dihydroergotoxine (ergoloid mesylates, a mixture rather than specifically dihydro-alpha-ergocryptine) with application to a human PK study, but no quantitative disposition parameters (CL, V, ka, half-life) are reported in the evidence. |
| popPK | de_2001 | irrelevant | 4 | 2 | Human DHEC interaction study reports only Cmax/AUC fold-changes and urinary excretion ratios, with no numeric clearance, volume, ka, Q, or compartmental/population-PK parameters. |
| PGx | de_2001 | not_relevant | 0 | 0 | The study reports a drug-drug interaction with erythromycin increasing DHEC exposure, not a pharmacogenomic effect of a gene variant, genotype, or phenotype. |
| popPK | de_2003 | relevant | 6 | 2 | Human single-dose PK study of alpha-dihydroergocryptine in renal impairment, but the evidence provides only relative Cmax/AUC and urinary-excretion ratios, not numeric clearance, volume, ka, Q, or compartmental/population-PK parameter values. |
| popPK | de_2006 | irrelevant | 4 | 3 | Human bioequivalence study reporting only exposure metrics (Cmax, Cmin, Cav, tmax) without clearance, volume, ka, half-life with volume, or a compartmental/population-PK model. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdihydro_alpha_ergocryptine%5D&amp;body=Drug%3A%20dihydro_alpha_ergocryptine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dihydro_alpha_ergocryptine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-16 11:05 UTC</sub>
