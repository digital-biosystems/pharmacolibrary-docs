<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05A&quot;,&quot;href&quot;:&quot;atc/N05A.md&quot;},{&quot;label&quot;:&quot;loxapine&quot;}]"></div>

# loxapine

- **generic name:** loxapine
- **ATC codes:** `N05AH01`
- **DrugBank:** [DB00408](https://go.drugbank.com/drugs/DB00408) · **PubChem:** [CID 3964](https://pubchem.ncbi.nlm.nih.gov/compound/3964)
- **molar mass:** 327.808 g/mol (C18H18ClN3O) — DrugBank
- **groups:** approved, investigational

## About

Loxapine is a tricyclic antipsychotic used primarily for schizophrenia and bipolar disorder. It is given orally in tablet, capsule, or liquid forms, or by inhalation via a metered aerosol powder. Loxapine is authorized in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q58614](https://www.wikidata.org/wiki/Q58614), [Wikipedia](https://en.wikipedia.org/wiki/Loxapine?oldid=1379513544) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Biton_2012_Rb_efflux](drugs/drug_loxapine/pd_Biton_2012_Rb_efflux.md) | rubidium efflux ← loxapine · direct Emax (saturable) effect | — | Biton B et al., The antipsychotic drug loxapine is an o…, The Journal of pharmacology… (2012) | [10.1124/jpet.111.184622](https://doi.org/10.1124/jpet.111.184622) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Biton_2012_channel_conductance](drugs/drug_loxapine/pd_Biton_2012_channel_conductance.md) | channel conductance ← loxapine · direct Emax (saturable) effect | — | Biton B et al., The antipsychotic drug loxapine is an o…, The Journal of pharmacology… (2012) | [10.1124/jpet.111.184622](https://doi.org/10.1124/jpet.111.184622) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=loxapine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | skeletal muscle | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| — | brain | `SLC6A4` binder | DrugBank actor |
| — | platelet | `SLC6A4` binder | DrugBank actor |

<sub>Actors without a tissue in the table: ADRA1A (binder), ADRA1B (binder), ADRA2A (binder), ADRA2B (binder), ADRA2C (binder), ADRB1 (binder), CHRM1 (binder), CHRM2 (binder), CHRM3 (binder), CHRM4 (binder), CHRM5 (binder), DRD1 (binder), DRD1 (target), DRD2 (target), DRD3 (binder), DRD4 (binder), DRD5 (binder), HRH1 (binder), HRH2 (binder), HRH4 (binder), HTR1A (binder), HTR1B (binder), HTR1D (binder), HTR1E (binder), HTR2A (target), HTR2C (target), HTR3A (binder), HTR5A (binder), HTR6 (binder), HTR7 (binder), SLC6A2 (binder), SLC6A3 (binder).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 00:45 | 2:22 | 0/0/0 | 2/0/0 | 0/0/0 | 3,938/176 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wong_2013.pdf` | Wong YC et al., Brain disposition and catalepsy after i…, Pharmaceutical research (2013) | popPK | 10 | [10.1007/s11095-013-1080-x](https://doi.org/10.1007/s11095-013-1080-x) | [23739987](https://pubmed.ncbi.nlm.nih.gov/23739987) | This is a PK/PD study on loxapine in rats, but the evidence text only provides qualitative descriptions of absorption and PD; specific quantitative parameter values (CL, V, ka, etc.) are not explicitly listed in the provided snippet. |

<sub>queue written 2026-11-24 00:42 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Biton_2012 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic pharmacology investigation of loxapine's effect on potassium channels, reporting EC50 values for channel activation rather than pharmacokinetic parameters (CL, V, T1/2). |
| PGx | Biton_2012 | not_relevant | 0 | 0 | The paper describes the pharmacological mechanism of loxapine as a Slack channel opener but does not report any pharmacogenomic effect of gene variants on loxapine's PK or PD parameters. |
| popPK | Dong_2017 | relevant | 9 | 0 | The paper describes a population PK model for loxapine, but the specific numeric parameter values are not present in the provided evidence text. |
| PGx | Dong_2017 | not_relevant | 0 | 0 | The paper focuses on population pharmacokinetic modeling and allometric scaling for pediatric dosing, with no mention of gene variants or pharmacogenomic effects. |
| popPK | Glusa_2000 | irrelevant | 0 | 0 | The paper is an in vitro pharmacological study characterizing 5-HT receptors, and loxapine is used only as a non-selective antagonist probe, not as a subject for PK analysis. |
| PGx | Glusa_2000 | not_relevant | 0 | 0 | The paper characterizes 5-HT2B receptor pharmacology in pig pulmonary artery and lists loxapine only as one of many antagonists used for receptor subtype identification, without reporting any pharmacogenomic effects on its PK or PD. |
| popPK | Hsu_2021 | irrelevant | 0 | 0 | This is an in-vitro antibacterial study of loxapine derivatives against Salmonella in macrophage cell culture; no PK parameters for loxapine are reported. |
| popPK | Liu_2003 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of receptor interactions in rat jejunum, not a pharmacokinetic study, and loxapine is used only as a test compound rather than the subject of PK modeling. |
| PGx | Liu_2003 | not_relevant | 0 | 0 | The study investigates pharmacological effects of loxapine on rat intestinal tissue in vitro and contains no genetic data, genotypes, or pharmacogenomic analysis. |
| popPK | Wong_2013 | relevant | 10 | 1 | This is a PK/PD study on loxapine in rats, but the evidence text only provides qualitative descriptions of absorption and PD; specific quantitative parameter values (CL, V, ka, etc.) are not explicitly listed in the provided snippet. |
| PGx | Wong_2013 | not_relevant | 0 | 0 | The study investigates the route of administration and metabolic contributions to PD in rats, but does not report any effect of genetic variants on loxapine's PK or PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bloxapine%5D&amp;body=Drug%3A%20loxapine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_loxapine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
