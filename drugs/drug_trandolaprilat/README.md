<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Trandolaprilat&quot;}]"></div>

# Trandolaprilat

- **generic name:** Trandolaprilat
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14209](https://go.drugbank.com/drugs/DB14209) · **PubChem:** none
- **molar mass:** 402.484 g/mol (C22H30N2O5) — DrugBank

## popPK records

_not available_

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CES1** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | formation | [Wang_2021](drugs/drug_trandolaprilat/pgx_Wang_2021_CES1_Q100.md) | Wang X et al., Impact of carboxylesterase 1 genetic po…, Clinical and translational… (2021) | [10.1111/cts.12989](https://doi.org/10.1111/cts.12989) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=trandolaprilat).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CES1` formation | PGx paper |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 18:38 | 3:35 | 0/0/0 | 0/0/0 | 0/0/1 | 90,829/4,935 | einfracz / qwen3.8-27b | 2 | 2/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 27 matched, 27 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_10 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Danielson_1994.pdf` | Danielson B et al., Pharmacokinetics and pharmacodynamics o…, Journal of cardiovascular p… (1994) | popPK | 9 |  | [7527102](https://pubmed.ncbi.nlm.nih.gov/7527102) | The study reports quantitative PK parameters (correlations, clearance trends) for trandolaprilat in humans, but specific numeric values for CL, V, or half-life are not explicitly listed in the provided abstract text. |
| `Li_2016.pdf` | Li X et al., Pharmacokinetics, Pharmacodynamics, and…, European journal of drug me… (2016) | popPK | 9 | [10.1007/s13318-015-0277-2](https://doi.org/10.1007/s13318-015-0277-2) | [25864194](https://pubmed.ncbi.nlm.nih.gov/25864194) | The study reports PK parameters for trandolaprilat (the active metabolite of trandolapril) in humans, but the specific quantitative values for clearance, volume, or half-life are not explicitly listed in the provided abstract text, only Cmax, AUC, and accumulation ratios. |
| `Arner_1994.pdf` | Arner P et al., Pharmacokinetics and pharmacodynamics o…, Journal of cardiovascular p… (1994) | popPK | 8 |  | [7527101](https://pubmed.ncbi.nlm.nih.gov/7527101) | The study reports PK parameters for trandolaprilat (the active metabolite) including Cmax, AUC, and accumulation ratios, but lacks explicit clearance (CL) or volume (V) values. |
| `Bevan_1993.pdf` | Bevan EG et al., Effect of renal function on the pharmac…, British journal of clinical… (1993) | popPK | 8 |  | [8443030](https://pubmed.ncbi.nlm.nih.gov/8443030) | The study reports PK parameters for trandolaprilat, but the evidence only provides correlation coefficients and qualitative descriptions rather than specific numeric values for clearance, volume, or half-life. |
| `Lenfant_1994.pdf` | Lenfant B et al., Trandolapril: pharmacokinetics of singl…, Journal of cardiovascular p… (1994) | popPK | 8 |  | [7527100](https://pubmed.ncbi.nlm.nih.gov/7527100) | The study reports PK parameters for trandolapril and its active metabolite trandolaprilat, but specific numeric values for clearance, volume, or metabolite concentrations are not present in the provided text. |
| `Magdy_2018.pdf` | Magdy R et al., Comparative pharmacokinetics of trandol…, Drug testing and analysis (2018) | popPK | 8 | [10.1002/dta.2357](https://doi.org/10.1002/dta.2357) | [29319234](https://pubmed.ncbi.nlm.nih.gov/29319234) | The study reports pharmacokinetic parameters for trandolaprilat in humans, but the specific numeric values are not present in the provided abstract or evidence text. |
| `Conen_1993.pdf` | Conen H et al., Pharmacologic profile of trandolapril,…, American heart journal (1993) | pd | 5 | [10.1016/0002-8703(93)90450-n](https://doi.org/10.1016/0002-8703(93)90450-n) | [8480624](https://www.ncbi.nlm.nih.gov/pubmed/8480624) | metadata signals extractable PD data (IC50) |
| `Desta_1995.pdf` | Desta B et al., Previous exposure to bradykinin unmasks…, The Journal of pharmacology… (1995) | pd | 5 |  | [7531766](https://www.ncbi.nlm.nih.gov/pubmed/7531766) | metadata signals extractable PD data (IC50) |
| `Chevillard_1994.pdf` | Chevillard C et al., Compared properties of trandolapril, en…, Journal of cardiovascular p… (1994) | pd | 4 |  | [7527095](https://www.ncbi.nlm.nih.gov/pubmed/7527095) | metadata signals extractable PD data (IC50) |
| `Cornell_1995.pdf` | Cornell MJ et al., Cloning and expression of an evolutiona…, The Journal of biological c… (1995) | pd | 4 | [10.1074/jbc.270.23.13613](https://doi.org/10.1074/jbc.270.23.13613) | [7775412](https://www.ncbi.nlm.nih.gov/pubmed/7775412) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 18:38 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Arner_1994 | relevant | 8 | 4 | The study reports PK parameters for trandolaprilat (the active metabolite) including Cmax, AUC, and accumulation ratios, but lacks explicit clearance (CL) or volume (V) values. |
| popPK | Bevan_1993 | relevant | 8 | 2 | The study reports PK parameters for trandolaprilat, but the evidence only provides correlation coefficients and qualitative descriptions rather than specific numeric values for clearance, volume, or half-life. |
| popPK | Ceconi_2007 | irrelevant | 0 | 0 | The study is an in-vitro binding assay measuring affinity (IC50) and selectivity ratios, not pharmacokinetic disposition parameters like clearance or volume. |
| popPK | Chevillard_1994 | irrelevant | 0 | 0 | The study focuses on in vitro ACE inhibitory activity and lipophilicity, not pharmacokinetic disposition parameters. |
| popPK | Conen_1993 | irrelevant | 2 | 0 | The paper is a pharmacologic profile/review that mentions a half-life but lacks quantitative compartmental PK parameters (CL, V, Q) or a population PK model. |
| popPK | Cornell_1995 | irrelevant | 0 | 0 | no_text gate: only 124 chars of text extracted (&lt; 400) |
| popPK | Danielson_1994 | relevant | 9 | 2 | The study reports quantitative PK parameters (correlations, clearance trends) for trandolaprilat in humans, but specific numeric values for CL, V, or half-life are not explicitly listed in the provided abstract text. |
| popPK | Desta_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of vascular relaxation in isolated canine arteries, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Guay_2003 | irrelevant | 2 | 1 | This is a narrative review that summarizes general pharmacokinetic properties (half-lives) but does not report original quantitative disposition parameters (CL, V, Q) or a population PK model. |
| popPK | Leighton_1996 | irrelevant | 0 | 0 | The study focuses on the metabolic effects of trandolapril on insulin sensitivity in rat muscle, not on the pharmacokinetic disposition parameters (CL, V, etc.) of the drug. |
| popPK | Lenfant_1994 | relevant | 8 | 2 | The study reports PK parameters for trandolapril and its active metabolite trandolaprilat, but specific numeric values for clearance, volume, or metabolite concentrations are not present in the provided text. |
| popPK | Li_2016 | relevant | 9 | 2 | The study reports PK parameters for trandolaprilat (the active metabolite of trandolapril) in humans, but the specific quantitative values for clearance, volume, or half-life are not explicitly listed in the provided abstract text, only Cmax, AUC, and accumulation ratios. |
| popPK | Magdy_2018 | relevant | 8 | 0 | The study reports pharmacokinetic parameters for trandolaprilat in humans, but the specific numeric values are not present in the provided abstract or evidence text. |
| PGx | Okumura_2001 | not_relevant | 0 | 0 | The study explicitly reports no significant difference in trandolaprilat plasma concentrations or ACE genotypes between patients with and without cough, indicating no pharmacogenomic effect. |
| popPK | Sekiguchi_1993 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of smooth muscle preparations and does not report any pharmacokinetic parameters. |
| popPK | Wiseman_1994 | irrelevant | 2 | 0 | The paper is a review of pharmacodynamic and pharmacokinetic properties, but the provided evidence contains no quantitative PK parameter values (CL, V, t1/2, etc.) for trandolaprilat. |
| popPK | de_1995 | irrelevant | 2 | 0 | The paper is a clinical profile/review that discusses qualitative properties and dose-response but does not report specific quantitative pharmacokinetic parameter values (CL, V, t1/2) for trandolaprilat. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrandolaprilat%5D&amp;body=Drug%3A%20trandolaprilat%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_trandolaprilat%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
