<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D04A&quot;,&quot;href&quot;:&quot;atc/D04A.md&quot;},{&quot;label&quot;:&quot;clemastine&quot;}]"></div>

# clemastine

- **generic name:** clemastine
- **ATC codes:** `D04AA14`, `R06AA04`
- **DrugBank:** [DB00283](https://go.drugbank.com/drugs/DB00283) · **PubChem:** [CID 26987](https://pubchem.ncbi.nlm.nih.gov/compound/26987)
- **molar mass:** 343.89 g/mol (C21H26ClNO) — DrugBank
- **groups:** approved, investigational

## About

Clemastine is a first-generation H1 antagonist used to treat conditions like urticaria. It is given by mouth in forms such as tablets, syrups, and gels, and is well absorbed. The drug is currently in use, indicated by its approved status.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q418145](https://www.wikidata.org/wiki/Q418145), [Wikipedia](https://en.wikipedia.org/wiki/Clemastine?oldid=1352982170) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Abbaali_2021_CC50](drugs/drug_clemastine/pd_Abbaali_2021_CC50.md) | HFF cytotoxicity (MTT) ← clemastine · stimulation effect | — | Abbaali I et al., Systematic Analysis of Clemastine, a Ca…, International journal of mo… (2021) | [10.3390/ijms23010068](https://doi.org/10.3390/ijms23010068) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Abbaali_2021_EC50](drugs/drug_clemastine/pd_Abbaali_2021_EC50.md) | percent total plaque area relative to control cultures ← clemastine · inhibition effect | — | Abbaali I et al., Systematic Analysis of Clemastine, a Ca…, International journal of mo… (2021) | [10.3390/ijms23010068](https://doi.org/10.3390/ijms23010068) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Planer_2014_T_cruzi_growth_inhibition](drugs/drug_clemastine/pd_Planer_2014_T_cruzi_growth_inhibition.md) | T. cruzi growth inhibition ← Clemastine · inhibition effect | — | Planer JD et al., Synergy testing of FDA-approved drugs i…, PLoS neglected tropical dis… (2014) | [10.1371/journal.pntd.0002977](https://doi.org/10.1371/journal.pntd.0002977) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Yang_2021_supernatant_viral_RNA_load](drugs/drug_clemastine/pd_Yang_2021_supernatant_viral_RNA_load.md) | supernatant viral RNA load ← clemastine · direct Emax (saturable) effect | — | Yang L et al., Identification of SARS-CoV-2 entry inhi…, Acta pharmacologica Sinica (2021) | [10.1038/s41401-020-00556-6](https://doi.org/10.1038/s41401-020-00556-6) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (cat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cat</span> | [Wang_1998_QT_prolongation](drugs/drug_clemastine/pd_Wang_1998_QT_prolongation.md) | QT prolongation ← clemastine · direct sigmoid Emax (Hill) effect | — | Wang WX et al., "Conventional" antihistamines slow card…, Journal of cardiovascular p… (1998) | [10.1097/00005344-199807000-00019](https://doi.org/10.1097/00005344-199807000-00019) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=clemastine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | brain | `CYP2D6` inhibitor | DrugBank actor |
| metabolism | liver | `CYP2D6` inhibitor | DrugBank actor |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: HRH1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 20:10 | 0:02 | 0/0/0 | 4/1/0 | 0/0/0 | 3,778/173 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 17 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbaali_2021 | irrelevant | 0 | 0 | This is an in-vitro antiparasitic activity study and reports no clemastine disposition parameters. |
| popPK | Agostino_2024 | irrelevant | 0 | 0 | This is an in-vitro antileishmanial screening study and reports no clemastine pharmacokinetic parameters. |
| popPK | Bomgren_1996 | irrelevant | 0 | 0 | This is an in-vitro study on fish gastric acid secretion where clemastine is used only as a non-essential comparator antagonist to demonstrate receptor specificity, not for pharmacokinetic analysis. |
| PGx | Bomgren_1996 | not_relevant | 0 | 0 | The paper studies gastric acid secretion in cod using clemastine as a control H1-antagonist; it does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Bánovcin_1987 | irrelevant | 0 | 0 | The study is an in vitro pharmacological investigation of airway reactivity in cats, not a pharmacokinetic study reporting quantitative disposition parameters for clemastine. |
| PGx | Bánovcin_1987 | not_relevant | 0 | 0 | The paper investigates acute inflammatory reactivity in cats, not human pharmacogenomics or genetic variants affecting clemastine's PK/PD. |
| popPK | Gozalo_1985 | irrelevant | 0 | 0 | The study evaluates clinical efficacy (histamine-induced bronchoconstriction) rather than pharmacokinetics, and reports no PK parameters for clemastine. |
| PGx | Gozalo_1985 | not_relevant | 0 | 0 | The paper compares the pharmacodynamic effects of clemastine vs placebo in asthmatic patients but does not report any data on gene variants or genotypes (pharmacogenomics). |
| popPK | Martin_2025 | irrelevant | 0 | 0 | The study measures remyelination effects, not clemastine pharmacokinetics or disposition parameters. |
| popPK | Mina_2021 | irrelevant | 1 | 6 | The paper is not a PK study, though it quotes a numeric volume of distribution in the discussion. |
| popPK | Noble_1986 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic analysis of H1-histamine receptor antagonism using clemastine as a pharmacological tool, with no pharmacokinetic parameters reported. |
| PGx | Noble_1986 | not_relevant | 0 | 0 | The paper reports a standard pharmacological study of clemastine's mechanism of action (H1 antagonism) in chromaffin cells, containing no information on gene variants, genotypes, or pharmacogenomic effects. |
| popPK | Planer_2014 | irrelevant | 0 | 0 | This is an antiparasitic efficacy study and reports no quantitative clemastine disposition parameters. |
| popPK | Radermecker_1981 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic investigation of histamine release inhibition, containing no pharmacokinetic parameters for clemastine. |
| PGx | Radermecker_1981 | not_relevant | 0 | 0 | The paper describes in vitro pharmacodynamic effects of antihistamines on histamine release but contains no information on genetic variants or pharmacogenomics. |
| popPK | Santos_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of histamine H1 receptor antagonists on snail neurons and does not report pharmacokinetic parameters for clemastine. |
| PGx | Santos_1995 | not_relevant | 0 | 0 | The paper reports pharmacological potency of clemastine on a snail neurone, not a pharmacogenomic effect on a human PK/PD parameter. |
| popPK | Vuurman_1994 | irrelevant | 0 | 0 | The study is a pharmacodynamic assessment of driving and psychomotor performance, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Vuurman_1994 | not_relevant | 0 | 0 | The study compares the effects of two drugs on driving performance but does not report any pharmacogenomic analysis or gene-specific effects on pharmacokinetic/pharmacodynamic parameters. |
| popPK | Wahlgren_1991 | irrelevant | 0 | 0 | The study is a clinical trial investigating the efficacy of clemastine for itching in atopic dermatitis patients and does not report pharmacokinetic parameters. |
| PGx | Wahlgren_1991 | not_relevant | 0 | 0 | The paper investigates the clinical efficacy of clemastine in atopic dermatitis but does not report any pharmacogenomic effects or gene variant associations on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Wang_1998 | irrelevant | 0 | 0 | The paper is an in-vitro cardiac electrophysiology study (QT prolongation) and does not report any pharmacokinetic parameters such as clearance or volume for clemastine. |
| PGx | Wang_1998 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamic effects of clemastine on cardiac repolarization in an animal model but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Wikberg_1992 | irrelevant | 0 | 0 | The paper is a receptor binding study involving clemastine as a competitive ligand, containing no pharmacokinetic disposition parameters. |
| PGx | Wikberg_1992 | not_relevant | 0 | 0 | The paper characterizes imidazoline receptor binding in guinea pigs and lists clemastine as a compound with uniphasic binding, but it does not report any pharmacogenomic variation or specific effect on clemastine's PK/PD parameters. |
| popPK | Yamanaka_1981 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study on gastrointestinal effects and does not report any pharmacokinetic parameters for clemastine. |
| PGx | Yamanaka_1981 | not_relevant | 0 | 0 | The paper investigates the pharmacological effects of azelastine on the gastrointestinal tract compared to clemastine, but it does not report any pharmacogenomic effects of gene variants on the PK or PD parameters of clemastine. |
| popPK | Yang_2021 | irrelevant | 0 | 0 | The paper is an in-vitro antiviral screening study reporting EC50/CC50 values for clemastine's activity against SARS-CoV-2, not pharmacokinetic parameters (CL, V, ka, etc.). |
| PGx | Yang_2021 | not_relevant | 0 | 0 | The paper reports in vitro antiviral activity of clemastine against SARS-CoV-2 but does not investigate the impact of genetic variants on its pharmacokinetic or pharmacodynamic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bclemastine%5D&amp;body=Drug%3A%20clemastine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_clemastine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
