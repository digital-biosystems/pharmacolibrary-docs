<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L03A&quot;,&quot;href&quot;:&quot;atc/L03A.md&quot;},{&quot;label&quot;:&quot;peginterferon alfa-2a&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;PeginterferonAlfa2a_Bi2017_nlmixr2lib&quot;,&quot;label&quot;:&quot;Bi_2017_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_peginterferon_alfa_2a/PeginterferonAlfa2a_Bi2017_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# peginterferon alfa-2a

- **generic name:** peginterferon alfa-2a
- **ATC codes:** `L03AB11`
- **DrugBank:** [DB00008](https://go.drugbank.com/drugs/DB00008) · **PubChem:** none
- **groups:** approved, investigational

## About

Peginterferon alfa-2a is a pegylated immunostimulant medication used to treat chronic hepatitis B and C, as well as polycythemia vera and essential thrombocytosis. It is usually given as a subcutaneous injection. The drug is authorised in the European Union and is listed as a World Health Organization essential medicine.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q420056](https://www.wikidata.org/wiki/Q420056), [Wikipedia](https://en.wikipedia.org/wiki/Peginterferon_alfa-2a?oldid=1335559740) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Start here

> **Bi_2017_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Chronic hepatitis B (HBsAg+, HBeAg+, Anti-HBeAg-, HBV DNA &gt;= 1e5 copies/mL, 2x ULN &lt;= ALT &lt;= 10x ULN, serum total bilirubin &lt;= 2x ULN). Disease grade either hepatitis (APRI &lt;= 2) or compensated cirrhosis (APRI &gt; 2)., n = 178. [Run it in the simulator](drugs/drug_peginterferon_alfa_2a/PeginterferonAlfa2a_Bi2017_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_peginterferon_alfa_2a/PeginterferonAlfa2a_Bi2017_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Bi_2017_nlmixr2lib](drugs/drug_peginterferon_alfa_2a/PeginterferonAlfa2a_Bi2017_nlmixr2lib.md) | ▶ model + simulator | 1-compartment, oral | 3 | Bi (2017) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Hruska_2015_Anemia](drugs/drug_peginterferon_alfa_2a/pd_Hruska_2015_Anemia.md) | Anemia ← peginterferon lambda-1a · categorical (graded) response model | — | Hruska M et al., Derivation of Phase 3 dosing for pegint…, Journal of clinical pharmac… (2015) | [10.1002/jcph.361](https://doi.org/10.1002/jcph.361) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Hruska_2015_Grade_3_4_aminotransferase_or_bilirubin_elevations](drugs/drug_peginterferon_alfa_2a/pd_Hruska_2015_Grade_3_4_aminotransferase_or_bilirubin_elevatio.md) | Grade 3-4 aminotransferase or bilirubin elevations ← peginterferon lambda-1a · categorical (graded) response model | — | Hruska M et al., Derivation of Phase 3 dosing for pegint…, Journal of clinical pharmac… (2015) | [10.1002/jcph.361](https://doi.org/10.1002/jcph.361) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Hruska_2015_Neutropenia](drugs/drug_peginterferon_alfa_2a/pd_Hruska_2015_Neutropenia.md) | Neutropenia ← peginterferon lambda-1a · categorical (graded) response model | — | Hruska M et al., Derivation of Phase 3 dosing for pegint…, Journal of clinical pharmac… (2015) | [10.1002/jcph.361](https://doi.org/10.1002/jcph.361) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Hruska_2015_undetectable_HCV_RNA_at_Week_4](drugs/drug_peginterferon_alfa_2a/pd_Hruska_2015_undetectable_HCV_RNA_at_Week_4.md) | undetectable HCV-RNA at Week 4 ← peginterferon lambda-1a · categorical (graded) response model | — | Hruska M et al., Derivation of Phase 3 dosing for pegint…, Journal of clinical pharmac… (2015) | [10.1002/jcph.361](https://doi.org/10.1002/jcph.361) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=peginterferon_alfa_2a).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP1A2` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: IFNA2 (modulator), IFNAR1 (target), IFNAR2 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 08:14 | 0:01 | 1/0/0 | 4/0/0 | 0/0/0 | 3,727/122 | einfracz / qwen3.8-27b | 13 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 10 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Brennan_2016 | relevant | 10 | 0 | The paper describes a population PK model for peginterferon alfa-2a, but specific numeric parameter values (CL, V, etc.) are not present in the provided evidence. |
| popPK | Funaki_2003_PAGE | irrelevant | 2 | 0 | The paper describes a Computer-Assisted Trial Design (CATD) approach using a PK/PD model to predict efficacy, but it does not report original quantitative disposition parameters (CL, V, etc.) in the provided text; it states that a model from a previous healthy volunteer study was used. |
| popPK | Hruska_2015 | irrelevant | 0 | 0 | The paper focuses on pharmacodynamic exposure-response analyses for peginterferon lambda-1a, using peginterferon alfa-2a only as a comparator/control, and does not report PK disposition parameters for peginterferon alfa-2a. |
| popPK | Huang_2021_2 | irrelevant | 0 | 0 | The study evaluates ropeginterferon alfa-2b with peginterferon alfa-2a serving only as a comparator, and no quantitative PK parameters for peginterferon alfa-2a are reported. |
| popPK | Jung_2018_2 | relevant | 10 | 0 | The paper reports a population PK model for the subject drug, but no quantitative parameter values are present in the provided text. |
| popPK | Sharda_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the 40 kDa PEG moiety (PEG40) itself, not the full conjugated drug peginterferon alfa-2a, and reports no specific parameters for the drug of interest. |
| popPK | Silva_2006_2 | relevant | 8 | 1 | The study is a PK comparison trial for peginterferon alfa-2a, but the evidence only provides a qualitative fold-change in exposure ("approximately 16-fold") and lacks specific quantitative disposition parameters like clearance, volume, or half-life. |
| popPK | Talpaz_2005 | relevant | 4 | 5 | The paper reports non-compartmental PK parameters (Cmax, AUC, Tmax) for PEG-IFN alpha-2a in humans, but lacks the specific quantitative disposition parameters (CL, V, Q, ka) or compartmental model definitions required for high-relevance population PK extraction. |
| popPK | Tong_2014 | irrelevant | 0 | 0 | The study investigates viral resistance mutations in the HCV NS5B polymerase, not the pharmacokinetics of peginterferon_alfa_2a. |
| popPK | Zeuzem_2001 | relevant | 6 | 0 | The text describes qualitative pharmacokinetic properties (sustained absorption, reduced clearance) for peginterferon alfa-2a but contains no numeric parameter values. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpeginterferon_alfa_2a%5D&amp;body=Drug%3A%20peginterferon_alfa_2a%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_peginterferon_alfa_2a%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
