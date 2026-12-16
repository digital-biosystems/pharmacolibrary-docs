<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Tesofensine&quot;}]"></div>

# Tesofensine

- **generic name:** Tesofensine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB06156](https://go.drugbank.com/drugs/DB06156) · **PubChem:** none
- **molar mass:** 328.28 g/mol (C17H23Cl2NO) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Tesofensine">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| tesofensine | parent | 328.28 | C17H23Cl2NO | DrugBank | — | Lehr_2010 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_m1, effect, effect_m1</sub> | [Lehr_2010_nlmixr2lib](drugs/drug_tesofensine/Tesofensine_Lehr2010_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Lehr T et al., Quantitative pharmacology approach in A…, The AAPS journal (2010) | [10.1208/s12248-009-9164-6](https://doi.org/10.1208/s12248-009-9164-6) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Appel_2014_DAT_occupancy_2](drugs/drug_tesofensine/pd_Appel_2014_DAT_occupancy_2.md) | striatal dopamine transporter (DAT) occupancy ← tesofensine · direct sigmoid Emax (Hill) effect | — | Appel L et al., Tesofensine, a novel triple monoamine r…, European neuropsychopharmac… (2014) | [10.1016/j.euroneuro.2013.10.007](https://doi.org/10.1016/j.euroneuro.2013.10.007) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Appel_2014_DAT_occupancy](drugs/drug_tesofensine/pd_Appel_2014_DAT_occupancy.md) | striatal dopamine transporter (DAT) occupancy ← tesofensine · direct sigmoid Emax (Hill) effect | — | Appel L et al., Tesofensine, a novel triple monoamine r…, European neuropsychopharmac… (2014) | [10.1016/j.euroneuro.2013.10.007](https://doi.org/10.1016/j.euroneuro.2013.10.007) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Lehr_2008_inhibition_of_the_dopamine_transporter](drugs/drug_tesofensine/pd_Lehr_2008_inhibition_of_the_dopamine_transporter.md) | inhibition of the dopamine transporter ← tesofensine · delayed effect through an effect compartment | — | Lehr T et al., Contribution of the active metabolite M…, British journal of pharmaco… (2008) | [10.1038/sj.bjp.0707539](https://doi.org/10.1038/sj.bjp.0707539) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Lehr_2008_inhibition_of_the_dopamine_transporter_2](drugs/drug_tesofensine/pd_Lehr_2008_inhibition_of_the_dopamine_transporter_2.md) | inhibition of the dopamine transporter ← M1 · delayed effect through an effect compartment | — | Lehr T et al., Contribution of the active metabolite M…, British journal of pharmaco… (2008) | [10.1038/sj.bjp.0707539](https://doi.org/10.1038/sj.bjp.0707539) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Lehr_2010_ADAS_cog](drugs/drug_tesofensine/pd_Lehr_2010_ADAS_cog.md) | assessment scale-cognitive subscale ← tesofensine and its metabolite M1 · delayed effect through an effect compartment | — | Lehr T et al., Quantitative pharmacology approach in A…, The AAPS journal (2010) | [10.1208/s12248-009-9164-6](https://doi.org/10.1208/s12248-009-9164-6) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=tesofensine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| — | brain | `SLC6A4` inhibitor | ChEMBL mechanism |
| — | platelet | `SLC6A4` inhibitor | ChEMBL mechanism |

<sub>Actors without a tissue in the table: SLC6A2 (inhibitor), SLC6A3 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 09:53 | 8:55 | 1/0/0 | 5/0/0 | 0/0/0 | 42,883/5,816 | einfracz / kimi-k3.1-pro | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 26 matched, 26 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lehr_2007.pdf` | Lehr T et al., Population pharmacokinetic modelling of…, British journal of clinical… (2007) | popPK | 10 | [10.1111/j.1365-2125.2007.02855.x](https://doi.org/10.1111/j.1365-2125.2007.02855.x) | [17324246](https://pubmed.ncbi.nlm.nih.gov/17324246) | Human population-PK model of tesofensine and its M1 metabolite with half-lives reported, but numeric CL/V/ka parameter values are not given in the evidence. |
| `Lehr_2008.pdf` | Lehr T et al., Contribution of the active metabolite M…, British journal of pharmaco… (2008) | popPK | 9 | [10.1038/sj.bjp.0707539](https://doi.org/10.1038/sj.bjp.0707539) | [17982477](https://pubmed.ncbi.nlm.nih.gov/17982477) | Mouse PK/PD modelling study of tesofensine and its metabolite M1 with one-compartment models, but no numeric disposition parameter values (CL, V, ka) are given in the abstract evidence. |
| `Lehr_2009.pdf` | Lehr T et al., A quantitative enterohepatic circulatio…, Clinical pharmacokinetics (2009) | popPK | 9 | [10.2165/11313370-000000000-00000](https://doi.org/10.2165/11313370-000000000-00000) | [19705923](https://pubmed.ncbi.nlm.nih.gov/19705923) | Human population-PK EHC model developed from IV tesofensine data, but no numeric tesofensine parameter values are provided in the evidence. |
| `Lehr_2010_2.pdf` | Lehr T et al., Semi-mechanistic population pharmacokin…, Clinical pharmacokinetics (2010) | popPK | 9 | [10.2165/11317210-000000000-00000](https://doi.org/10.2165/11317210-000000000-00000) | [20000889](https://pubmed.ncbi.nlm.nih.gov/20000889) | Human population-PK DDI model of tesofensine with itraconazole, but only a 38% clearance reduction and exposure changes are given, with no absolute CL/V/ka parameter values in the provided evidence. |
| `Lehr_2010.pdf` | Lehr T et al., Quantitative pharmacology approach in A…, The AAPS journal (2010) | popPK | 8 | [10.1208/s12248-009-9164-6](https://doi.org/10.1208/s12248-009-9164-6) | [20077053](https://pubmed.ncbi.nlm.nih.gov/20077053) | Human population PK/PD modeling of tesofensine and its metabolite M1 with one-compartment models is described, but no numeric PK parameter values are provided in the evidence. |
| `Appel_2014.pdf` | Appel L et al., Tesofensine, a novel triple monoamine r…, European neuropsychopharmac… (2014) | pd | 5 | [10.1016/j.euroneuro.2013.10.007](https://doi.org/10.1016/j.euroneuro.2013.10.007) | [24239329](https://www.ncbi.nlm.nih.gov/pubmed/24239329) | metadata signals extractable PD data (sigmoid) |

<sub>queue written 2026-12-16 09:51 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Appel_2014 | irrelevant | 2 | 1 | PET dopamine transporter occupancy study with an Emax exposure-response model; no tesofensine disposition parameters (CL, V, Q, ka, half-life) are reported, only plasma concentrations and occupancy estimates. |
| popPK | Lehr_2007 | relevant | 10 | 4 | Human population-PK model of tesofensine and its M1 metabolite with half-lives reported, but numeric CL/V/ka parameter values are not given in the evidence. |
| popPK | Lehr_2008 | relevant | 9 | 2 | Mouse PK/PD modelling study of tesofensine and its metabolite M1 with one-compartment models, but no numeric disposition parameter values (CL, V, ka) are given in the abstract evidence. |
| popPK | Lehr_2009 | relevant | 9 | 2 | Human population-PK EHC model developed from IV tesofensine data, but no numeric tesofensine parameter values are provided in the evidence. |
| popPK | Lehr_2010 | relevant | 8 | 1 | Human population PK/PD modeling of tesofensine and its metabolite M1 with one-compartment models is described, but no numeric PK parameter values are provided in the evidence. |
| popPK | Lehr_2010_2 | relevant | 9 | 3 | Human population-PK DDI model of tesofensine with itraconazole, but only a 38% clearance reduction and exposure changes are given, with no absolute CL/V/ka parameter values in the provided evidence. |
| PGx | Lehr_2010_2 | not_relevant | 0 | 0 | The paper examines a drug-drug interaction between tesofensine and itraconazole via CYP3A4 inhibition, not a pharmacogenomic effect of a gene variant, genotype, or phenotype on PK/PD parameters. |
| popPK | Rascol_2008 | irrelevant | 2 | 0 | Phase 2 efficacy/safety trial in Parkinson disease; pharmacokinetics listed only as a secondary endpoint with plasma concentration increasing with dose, but no quantitative disposition parameters (CL, V, ka, half-life) or compartmental model reported. |
| popPK | Stroh_2013 | irrelevant | 0 | 0 | The study models rolofylline and its metabolites, not tesofensine, despite reporting numeric PK parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btesofensine%5D&amp;body=Drug%3A%20tesofensine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tesofensine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
