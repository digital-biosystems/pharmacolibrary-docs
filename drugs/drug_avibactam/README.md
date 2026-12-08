<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Avibactam&quot;}]"></div>

# Avibactam

- **generic name:** Avibactam
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB09060](https://go.drugbank.com/drugs/DB09060) · **PubChem:** [CID 9835049](https://pubchem.ncbi.nlm.nih.gov/compound/9835049)
- **molar mass:** 265.24 g/mol (C7H11N3O6S) — DrugBank
- **groups:** approved, investigational

## About

**Description.** Avibactam is a non-β-lactam β-lactamase inhibitor that is available in combination with ceftazidime (Avycaz). This combination was approved by the FDA on February 25, 2015 for the treatment of complicated intra-abdominal infections in combination with metronidazole, and the treatment of complicated urinary tract infections, including pyelonephritis caused by antibiotic resistant-pathogens, including those caused by multi-drug resistant gram-negative bacterial pathogens. As there is limited clinical safety and efficacy data, Avycaz should be reserved for patients over 18 years old who have limited or not alternative treatment options.

**Indication.** Avibactam as a combination product with [ceftazidime] (AVYCAZ) is indicated for:

- In combination with [metronidazole], is indicated for the treatment of complicated intra-abdominal infections caused by the following susceptible microorganisms: Escherichia coli, Klebsiella pneumoniae, Proteus mirabilis, Providencia stuartii, Enterobacter cloacae, Klebsiella oxytoca, and Pseudomonas aeruginosa in adult and pediatric patients (at least 31 weeks gestational age). [L52435]
- For the treatment of complicated urinary tract infections including pyelonephritis caused by the following susceptible microorganisms: Escherichia coli, Klebsiella pneumoniae, Citrobacter koseri, Enterobacter aerogenes, Enterobacter cloacae, Citrobacter freundii, Proteus spp., and Pseudomonas aeruginosa in adult and pediatric patients (at least 31 weeks gestational age). [L52435]
- For the treatment of hospital-acquired and ventilator-associated bacterial pneumonia (HABP/VABP) in adult and pediatric patients (at least 31 weeks gestational age).[L52435]

Avibactam as a combination product with [aztreonam] (EMBLAVEO) is indicated for:

- In combination with [metronidazole], in patients 18 years and older who have limited or no alternative options for the treatment of complicated intra-abdominal infections (cIAI) including those caused by the following susceptible gram-negative microorganisms: Escherichia coli, Klebsiella pneumoniae, Klebsiella oxytoca, Enterobacter cloacae complex, Citrobacter freundii complex, and Serratia marcescens. [L52460]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB09060">DrugBank DB09060</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| avibactam | parent | 265.24 | C7H11N3O6S | DrugBank | [9835049](https://pubchem.ncbi.nlm.nih.gov/compound/9835049) | SanzCodina_2023_PAGE |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [SanzCodina_2023_PAGE_reference](drugs/drug_avibactam/Avibactam_SanzCodina2023_reference.md) | — | 1-compartment (no model) | 4 | Maria Sanz Codina et al., Evaluating ceftazidime-avibactam exposu…, PAGE (2023) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Kristoffersson_2017_PAGE_CFU](drugs/drug_avibactam/pd_Kristoffersson_2017_PAGE_CFU.md) | CFU ← Avibactam · direct linear effect | — | Anders N. Kristoffersson et al., A Novel Mechanism-Based Pharmacokinetic…, PAGE (2017) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Kristoffersson_2017_PAGE_Potentiation_of_CAZ](drugs/drug_avibactam/pd_Kristoffersson_2017_PAGE_Potentiation_of_CAZ.md) | Potentiation of CAZ ← Avibactam · direct Emax (saturable) effect | — | Anders N. Kristoffersson et al., A Novel Mechanism-Based Pharmacokinetic…, PAGE (2017) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from keyword rules on the title and abstract — no LLM answer yet).">in vitro</span> | [Kroemer_2022_PAGE_bacterial_regrowth](drugs/drug_avibactam/pd_Kroemer_2022_PAGE_bacterial_regrowth.md) | bacterial regrowth ← CZA · direct sigmoid Emax (Hill) effect | — | Kroemer et al., A general pharmacodynamic interaction m…, PAGE (2022) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Olivares_2024_PAGE_Shannon_index](drugs/drug_avibactam/pd_Olivares_2024_PAGE_Shannon_index.md) | Shannon index ← avibactam · indirect response — drug inhibits the production of Shannon index | — | Carlos Olivares et al., Mathematical Modeling Of Gut Microbiota…, PAGE (2024) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 19:21 | 0:01 | 1/0/0 | 4/0/0 | 0/0/0 | 1,589/104 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 273 matched, 10 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aubry_2024_PAGE | relevant | 6 | 3 | The study models avibactam PK in rabbits with compartmental details and half-life, but specific clearance (CL) and volume (V) numeric values are not present in the provided text. |
| popPK | Carrothers_2014_ACoP_2 | irrelevant | 2 | 0 | Although the abstract describes an IV avibactam PopPK model, the provided parameter table (Table 1) contains values for an oral extended-release/immediate-release model (with bioavailability F and Ka) that do not match the IV study described, and no explicit numeric parameter values for the IV avibactam model are present in the evidence. |
| popPK | HinojalZazo_2024_PAGE | relevant | 10 | 0 | The paper describes a PK/PD simulation study for avibactam in humans, but the specific numeric parameter values (CL, V, etc.) used in the model are not provided in the text and are likely referenced from external sources or supplementary material not included here. |
| popPK | Kristoffersson_2017_PAGE | irrelevant | 2 | 1 | The study focuses on in vitro pharmacodynamics (bacterial killing) rather than pharmacokinetics, and while PK parameters were modeled, no numeric avibactam disposition values (CL, V, etc.) are provided in the evidence. |
| popPK | OJeanson_2022_PAGE | irrelevant | 2 | 0 | The study is a simulation-based PK/PD evaluation that references previously published PK parameters rather than reporting original quantitative disposition values for avibactam. |
| popPK | OJeanson_2023_PAGE | irrelevant | 2 | 0 | The paper is a simulation study that extracts PK models from the literature to calculate Probabilities of Target Attainment (PTA) rather than reporting original quantitative PK parameter values (CL, V, Q) for avibactam. |
| popPK | Olivares_2024_PAGE | relevant | 6 | 0 | The paper describes a population PK model for avibactam (co-administered with ceftazidime) in humans, but no specific quantitative parameter values (CL, V, etc.) are reported in the provided text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bavibactam%5D&amp;body=Drug%3A%20avibactam%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_avibactam%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 08:00 UTC</sub>
