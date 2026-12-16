<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;alpha-Tocopherol succinate&quot;}]"></div>

# alpha-Tocopherol succinate

- **generic name:** alpha-Tocopherol succinate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14001](https://go.drugbank.com/drugs/DB14001) · **PubChem:** none
- **molar mass:** 530.79 g/mol (C33H54O5) — DrugBank

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| alpha_tocopherol_succinate | metabolite | 530.79 | C33H54O5 | DrugBank | — | Teng_2005 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'serum AUC' 2601.…</sub> | [Teng_2005_reference](drugs/drug_alpha_tocopherol_succinate/AlphaTocopherolSuccinate_Teng2005_reference.md) | — | 1-compartment (no model) | 3 | Teng XW et al., Pharmacokinetics and tissue distributio…, Biopharmaceutics & drug dis… (2005) | [10.1002/bdd.451](https://doi.org/10.1002/bdd.451) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 01:15 | 2:54 | 1/0/0 | 0/0/0 | 0/0/0 | 135,503/12,682 | einfracz / qwen3.8-27b | 3 | 1/0 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 205 matched, 48 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Teng_2005.pdf` | Teng XW et al., Pharmacokinetics and tissue distributio…, Biopharmaceutics & drug dis… (2005) | popPK | 10 | [10.1002/bdd.451](https://doi.org/10.1002/bdd.451) | [15900617](https://pubmed.ncbi.nlm.nih.gov/15900617) | The study reports explicit quantitative pharmacokinetic parameters (AUC, t1/2, CL, Vd) for alpha_tocopherol_succinate in rats. |
| `Sampayo-Reyes_2006.pdf` | Sampayo-Reyes A et al., Tocopherol esters inhibit human glutath…, Acta biochimica Polonica (2006) | pd | 4 |  | [17019444](https://www.ncbi.nlm.nih.gov/pubmed/17019444) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 01:14 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bor_2022 | irrelevant | 0 | 0 | The paper focuses on the structural characterization and biodistribution of drug delivery nanoparticles (hexosomes/vesicles) using alpha-tocopherol succinate as a PEGylating lipid, rather than reporting population-pharmacokinetic parameters for alpha-tocopherol succinate as a therapeutic drug. |
| popPK | Chu_2020 | irrelevant | 0 | 0 | The pharmacokinetic parameters reported are for the model drug sorafenib, not the carrier component alpha_tocopherol_succinate. |
| popPK | Fernandes_2018 | irrelevant | 2 | 2 | The study focuses on the antitumor efficacy and biodistribution of a drug combination (TS + Doxorubicin) rather than the population pharmacokinetics of alpha-tocopherol succinate alone; the only PK parameter provided (T1/2β) is for the nanoparticle formulation, not a disposition model for the drug itself. |
| popPK | Fujita_2010 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of cell death pathways and does not report pharmacokinetic parameters. |
| popPK | Guo_2020 | irrelevant | 0 | 0 | The study focuses on the formulation, stability, and antimetastatic efficacy of a gemcitabine-prodrug, not the pharmacokinetic parameters of alpha-tocopherol_succinate. |
| popPK | Hahn_2006 | irrelevant | 0 | 0 | The study focuses on the antitumor efficacy and metastatic inhibition of alpha-tocopheryloxyacetic acid and alpha-tocopheryl succinate in murine models, reporting no pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| PGx | Hirsiger_2021 | not_relevant | 0 | 0 | The paper studies vaccine-induced autoimmunity and bone toxicity, not the pharmacokinetics or pharmacodynamics of alpha-tocopherol succinate as a drug. |
| PGx | Hu_2025 | not_relevant | 0 | 0 | The study investigates the therapeutic efficacy of a drug-drug nanocrystal formulation in a cholestatic liver injury model, with no mention of genetic variants or pharmacogenomic effects on PK/PD parameters. |
| popPK | Lages_2021 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of a doxorubicin-tocopherol succinate conjugate and doxorubicin, with tocopherol succinate acting as a linker/adjuvant rather than the subject drug for which specific PK parameters (CL, V, etc.) are reported. |
| popPK | Li_2020 | irrelevant | 0 | 0 | The paper describes a cancer nanomedicine formulation using a derivative of vitamin E succinate (alpha-tocopherol succinate) as a prodrug component, rather than studying the pharmacokinetics of the drug itself. |
| popPK | Lian_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of paclitaxel (the cargo drug), not the alpha_tocopherol_succinate (vitamin E succinate) carrier itself. |
| popPK | Liang_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of paclitaxel (PTX) loaded in alpha-tocopherol succinate-modified chitosan micelles, not the pharmacokinetic parameters of alpha-tocopherol succinate itself as the subject drug. |
| popPK | Ling_2020 | irrelevant | 1 | 0 | The paper focuses on a nanoformulation of irinotecan conjugated with vitamin E succinate (VES-Ir), and the provided abstract only contains qualitative pharmacokinetic descriptions (enhanced bioavailability, long retention) and in vitro cytotoxicity data (IC50), lacking quantitative PK parameters for alpha_tocopherol_succinate as a standalone subject drug. |
| popPK | Liu_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of sorafenib delivered via a nanomicelle carrier, with alpha-tocopherol succinate serving only as a structural component of the polymer carrier, not as the subject drug. |
| popPK | Marotta_2025 | irrelevant | 0 | 0 | The study focuses on the synthesis and in-vitro characterization of platinum(IV) prodrugs functionalized with alpha-tocopherol succinate, not the pharmacokinetic disposition of alpha-tocopherol succinate itself. |
| popPK | Muhammad_2016 | irrelevant | 0 | 0 | The study is an in-vitro formulation and cytotoxicity study of a nanocarrier containing α-tocopheryl succinate, with no pharmacokinetic parameter reporting for the drug. |
| popPK | Neuzil_2003 | irrelevant | 0 | 0 | The paper is a review discussing the mechanism of action and potential of alpha-tocopheryl succinate as an anticancer agent, and it does not report any quantitative pharmacokinetic parameter values (e.g., CL, V, t1/2) in the provided text. |
| popPK | Pereira-Silva_2025 | irrelevant | 0 | 0 | The paper describes a nanomedicine formulation for pancreatic cancer therapy in vitro and does not report pharmacokinetic parameters for alpha_tocopherol_succinate. |
| popPK | Sampayo-Reyes_2006 | irrelevant | 0 | 0 | The study is an in vitro enzymatic inhibition assay measuring IC50 values for GSTO1-1, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | The study focuses on doxorubicin delivery via a ditocopherol-based polymer carrier, not the PK of alpha_tocopherol_succinate itself. |
| popPK | Zurita_2007 | irrelevant | 0 | 0 | The paper is a toxicological study on indium nitrate where alpha_tocopherol_succinate is used only as a modulator to investigate mechanisms, with no pharmacokinetic parameters reported. |
| popPK | de_2018 | irrelevant | 0 | 0 | The study is an in-vitro cancer therapy investigation using D-α-Tocopherol succinate as a drug component, reporting no pharmacokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balpha_tocopherol_succinate%5D&amp;body=Drug%3A%20alpha_tocopherol_succinate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_alpha_tocopherol_succinate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 01:14 UTC</sub>
