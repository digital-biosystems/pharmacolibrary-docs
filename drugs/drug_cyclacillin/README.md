<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cyclacillin&quot;}]"></div>

# Cyclacillin

- **generic name:** Cyclacillin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB01000](https://go.drugbank.com/drugs/DB01000) · **PubChem:** [CID 19003](https://pubchem.ncbi.nlm.nih.gov/compound/19003)
- **molar mass:** 341.426 g/mol (C15H23N3O4S) — DrugBank
- **groups:** approved

## About

**Description.** A cyclohexylamido analog of penicillanic acid.

**Indication.** For the treatment of bacterial infections caused by susceptible organisms.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB01000">DrugBank DB01000</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Wagner_1980_antibacterial_activity](drugs/drug_cyclacillin/pd_Wagner_1980_antibacterial_activity.md) | antibacterial activity ← cyclacillin · inhibition effect | — | Wagner KF et al., Pharmacological and in vitro evaluation…, Antimicrobial agents and ch… (1980) | [10.1128/AAC.17.1.89](https://doi.org/10.1128/AAC.17.1.89) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Mun_2026_None](drugs/drug_cyclacillin/pd_Mun_2026_None.md) | None ← None · model not identified | — | Mun KR et al., Development of a predictive platform fo…, Translational and clinical… (2026) | [10.12793/tcp.2026.34.e14](https://doi.org/10.12793/tcp.2026.34.e14) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=cyclacillin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC15A1` inhibitor, `SLC22A5` inhibitor | DrugBank actor |
| distribution | skeletal muscle | `SLC22A5` inhibitor | DrugBank actor |
| excretion | kidney | `SLC15A2` inhibitor, `SLC22A5` inhibitor | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-09 18:35 | 17:04 | 0/0/0 | 1/1/0 | 0/0/0 | 829,689/13,927 | einfracz / qwen3.8-27b | 29 | 20/9 | 29/0 | 0 |

## Coverage

- **PubMed hits:** 997 matched, 42 returned
- **screened:** 29  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Janssen_1976.pdf` | Janssen FW et al., Effect of sex hormones on the dispositi…, Drug metabolism and disposi… (1976) | popPK | 10 |  | [11975](https://pubmed.ncbi.nlm.nih.gov/11975) | The study models the pharmacokinetics of cyclacillin's metabolite (ACHC) in rats, but specific numeric parameter values are not provided in the text evidence. |
| `Ginsburg_1981.pdf` | Ginsburg CM et al., Comparative pharmacokinetics of cyclaci…, Antimicrobial agents and ch… (1981) | popPK | 8 | [10.1128/AAC.19.6.1086](https://doi.org/10.1128/AAC.19.6.1086) | [7271275](https://pubmed.ncbi.nlm.nih.gov/7271275) | The paper is a PK study of cyclacillin in humans, but the provided evidence contains only qualitative descriptions and dosages, lacking specific numeric parameter values like CL, V, or t1/2. |

<sub>queue written 2026-12-09 18:34 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adamiszak_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for ceftaroline, not cyclacillin. |
| popPK | Asiri_2026 | irrelevant | 0 | 0 | The paper is a systematic review focused on vancomycin and beta-lactam antibiotics (specifically ceftolozane/tazobactam, meropenem) in patients with augmented renal clearance, and does not contain pharmacokinetic data for cyclacillin. |
| popPK | Aubry_2025 | irrelevant | 0 | 0 | The study is an in vitro PKPD modeling of ceftazidime/avibactam and colistin, with no data for cyclacillin. |
| popPK | Baklouti_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amoxicillin, not cyclacillin. |
| popPK | Bardhi_2026 | irrelevant | 0 | 0 | The paper reports population PK parameters for ampicillin, not cyclacillin, making it irrelevant to the subject drug. |
| popPK | Barker_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amoxicillin, benzylpenicillin, flucloxacillin, and piperacillin; cyclacillin is not mentioned or included in the analysis. |
| popPK | Baroutis_2026 | irrelevant | 0 | 0 | The paper investigates the photochemical properties of verteporfin, a different drug, and contains no data regarding cyclacillin pharmacokinetics. |
| popPK | Boulanger_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for sulfonamides and trimethoprim in pigs, but does not investigate cyclacillin. |
| popPK | Buhl_2026 | irrelevant | 0 | 0 | The paper is a study on CAR T cell therapy for malignant rhabdoid tumors and contains no pharmacokinetic data for cyclacillin. |
| popPK | Dorofaeff_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of piperacillin and tazobactam, not cyclacillin. |
| popPK | Friedman_1977 | irrelevant | 0 | 0 | The study focuses on immunogenicity and antimicrobial efficacy in mice, not pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Ginsburg_1981 | relevant | 8 | 1 | The paper is a PK study of cyclacillin in humans, but the provided evidence contains only qualitative descriptions and dosages, lacking specific numeric parameter values like CL, V, or t1/2. |
| popPK | Golparian_2026 | irrelevant | 0 | 0 | The paper is a study on antimicrobial resistance prediction for Neisseria gonorrhoeae and does not report pharmacokinetic parameters for cyclacillin. |
| popPK | Gong_2026 | irrelevant | 0 | 0 | The paper is a review of AI applications in medication timing and does not report pharmacokinetic parameters for cyclacillin. |
| popPK | Greppmair_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for piperacillin, not cyclacillin. |
| popPK | Hertz_1973 | irrelevant | 0 | 0 | The paper reports qualitative comparisons and percentages of excretion but lacks explicit quantitative PK parameters (CL, V, Ka, t1/2) required for pharmacokinetic modeling. |
| popPK | Janssen_1976 | relevant | 10 | 1 | The study models the pharmacokinetics of cyclacillin's metabolite (ACHC) in rats, but specific numeric parameter values are not provided in the text evidence. |
| popPK | Kir_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of atenolol and metoprolol in rats, not cyclacillin. |
| popPK | Lee_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for oxacillin, not cyclacillin. |
| popPK | Lin_2026 | irrelevant | 0 | 0 | The paper is a study on gene expression quantitative trait loci (eQTLs) and has no content related to the pharmacokinetics of cyclacillin. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper investigates the antiviral mechanism of ritonavir against human cytomegalovirus and does not involve the drug cyclacillin. |
| popPK | McCracken_1983 | irrelevant | 0 | 0 | no_text gate: only 140 chars of text extracted (&lt; 400) |
| popPK | Mizen_1995 | irrelevant | 2 | 0 | Cyclacillin is used only as a comparator agent for intestinal uptake and clearance, and no quantitative PK parameters (CL, V, ka) for cyclacillin are reported, only qualitative comparisons and uptake percentages. |
| popPK | Muetter_2026 | irrelevant | 0 | 0 | The paper focuses on pharmacodynamic measurements (CFU vs. luminescence) of bacterial populations treated with various antimicrobials and does not report pharmacokinetic parameters (CL, V, ka) for cyclacillin or any other drug. |
| popPK | Mun_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for gentamicin, not cyclacillin. |
| popPK | Ordoñez_1983 | irrelevant | 0 | 0 | The paper is a clinical efficacy study for sinus infections and does not report any quantitative pharmacokinetic parameters (clearance, volume, half-life) for cyclacillin. |
| popPK | Pais_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cefepime in rats, not cyclacillin. |
| popPK | Qin_2026 | irrelevant | 0 | 0 | The paper focuses on AI-driven design of controlled-release systems for drugs like semaglutide, risperidone, and goserelin, and does not mention or provide pharmacokinetic data for cyclacillin. |
| popPK | Rodríguez-Ochoa_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of temocillin, not cyclacillin. |
| popPK | Scheld_1986 | irrelevant | 1 | 1 | The paper is a clinical efficacy trial for acute maxillary sinusitis that reports only a single spot serum concentration on day 10 of therapy, without deriving any quantitative pharmacokinetic parameters (CL, V, ka, half-life). |
| popPK | Schouwenburg_2026 | irrelevant | 0 | 0 | The study investigates PK/PD of other beta-lactams (cefotaxime, ceftazidime, ceftriaxone, cefuroxime, flucloxacillin, meropenem) and does not mention cyclacillin. |
| popPK | Shah_2025 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of clarithromycin, not cyclacillin. |
| popPK | Sjövall_1985 | irrelevant | 4 | 2 | Cyclacillin is used primarily as a comparator/reference probe to study the absorption of other aminopenicillins (ampicillin, amoxycillin, bacampicillin), and no specific PK parameter values (CL, V, ka, t1/2) for cyclacillin itself are reported, only relative delays and clearance changes of the other drugs. |
| popPK | Tung_2025 | irrelevant | 0 | 0 | The study focuses on ampicillin and ceftriaxone pharmacokinetics, not cyclacillin. |
| popPK | Wagner_1980 | irrelevant | 2 | 0 | The paper describes a pharmacokinetic study of cyclacillin in humans, but the extracted evidence only provides qualitative descriptions of serum levels declining below MIC and does not contain any quantitative disposition parameters (CL, V, t1/2, etc.). |
| popPK | Wan_2026 | irrelevant | 0 | 0 | The paper studies the mechanistic anti-metastatic effects of calycosin on hepatocellular carcinoma, not the pharmacokinetics of cyclacillin. |
| popPK | Wassef_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cefazolin, not cyclacillin. |
| popPK | Westra_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of venetoclax and cobicistat, not cyclacillin. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of contezolid, not cyclacillin. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for vancomycin, not cyclacillin. |
| popPK | Yao_2026 | irrelevant | 0 | 0 | The study reports PK parameters for the monoclonal antibody SIG001, not for the antibiotic cyclacillin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcyclacillin%5D&amp;body=Drug%3A%20cyclacillin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cyclacillin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
