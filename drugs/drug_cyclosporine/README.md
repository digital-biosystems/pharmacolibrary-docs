<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cyclosporine&quot;}]"></div>

# Cyclosporine

- **generic name:** Cyclosporine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB00091](https://go.drugbank.com/drugs/DB00091) · **PubChem:** [CID 5284373](https://pubchem.ncbi.nlm.nih.gov/compound/5284373)
- **molar mass:** 1202.635 g/mol (C62H111N11O12) — DrugBank
- **groups:** approved, investigational, vet_approved

## About

**Description.** Cyclosporine is a calcineurin inhibitor known for its immunomodulatory properties that prevent organ transplant rejection and treat various inflammatory and autoimmune conditions. It is isolated from the fungus _Beauveria nivea_.[A174049] Initially manufactured by Sandoz and approved for use by the FDA in 1983, cyclosporine is now available in various products by Novartis (previously known as Sandoz).[L11097,L3734,L11118]

**Indication.** Cyclosporine is approved for a variety of conditions. Firstly, it is approved for the prophylaxis of organ rejection in allogeneic kidney, liver, and heart transplants. It is also used to prevent bone marrow transplant rejection. For the above indications, cyclosporine can be used in conjunction with azathioprine and corticosteroids. Finally, cyclosporine can be used in patients who have chronic transplant rejection and have received previous immunosuppressive therapy[L3002] and to prevent or treat graft-versus-host disease (GVHD).[L11097]

Secondly, cyclosporine is used for the treatment of patients with severe active rheumatoid arthritis (RA) when they no longer respond to methotrexate alone.[L3734] It can be used for the treatment of adult non-immunocompromised patients with severe, recalcitrant, plaque psoriasis that have failed to respond to at least one systemic therapy or when systemic therapies are not tolerated or contraindicated.[L3734] The ophthalmic solution of cyclosporine is indicated to increase tear production in patients suffering from keratoconjunctivitis sicca.[L11097] In addition, cyclosporine is approved for the treatment of steroid dependent and steroid-resistant nephrotic syndrome due to glomerular diseases which may include minimal change nephropathy, focal and segmental glomerulosclerosis or membranous glomerulonephritis.[L11097]

A cyclosporine ophthalmic emulsion is indicated in the treatment of vernal keratoconjunctivitis in adults and children.[L34694]

Off-label, cyclosporine is commonly used for the treatment of various autoimmune and inflammatory conditions such as atopic dermatitis, blistering disorders, ulcerative colitis, juvenile rheumatoid arthritis, uveitis, connective tissue diseases, as well as idiopathic thrombocytopenic purpura.[A139,A174085,A189393,A189396,A189399]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB00091">DrugBank DB00091</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Roganović_2021_PAGE_reference](drugs/drug_cyclosporine/Cyclosporine_Roganovi2021PAGE_reference.md) | — | 1-compartment (no model) | 0 | Maša Roganović et al., Population pharmacokinetic modelling of…, PAGE (2021) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Albitar_2021_PAGE_eGFR](drugs/drug_cyclosporine/pd_Albitar_2021_PAGE_eGFR.md) | estimated glomerular filtration rate ← cyclosporine AUC · direct Emax (saturable) effect | — | Orwa Albitar et al., A Pharmacokinetic and Pharmacodynamic M…, PAGE (2021) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 19:24 | 0:00 | 0/1/0 | 1/0/0 | 0/0/0 | 1,051/95 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Albitar_2021_PAGE | relevant | 8 | 2 | The study develops a PKPD model for cyclosporine in humans and reports PD parameters (Emax, EAUC50), but explicitly states that population PK parameters were "fixed to the published values" rather than reported as new quantitative estimates in this abstract. |
| popPK | Alimpertis_2023_PAGE | irrelevant | 2 | 0 | The paper is a methodological review discussing absorption concepts, and while cyclosporine is listed as one of many drugs analyzed, no specific quantitative pharmacokinetic parameter values for it are provided in the text. |
| popPK | Alimpertis_2025_PAGE | irrelevant | 3 | 0 | The paper is a software tool validation abstract that mentions cyclosporine only as a test case using previously published data, and no specific numeric PK parameters for cyclosporine are provided in the evidence. |
| popPK | Alimpertis_2025_PAGE_2 | irrelevant | 1 | 0 | The paper is a conceptual review on the Finite Absorption Time concept, and while it mentions the application of PBFTPK models to cyclosporine bioequivalence data, no quantitative pharmacokinetic parameters (CL, V, ka) for cyclosporine are reported in the text. |
| popPK | Bonnefois_2014_ACoP | irrelevant | 0 | 0 | The paper describes a general methodological web-based tool for Limited Sampling Strategy (LSS) and uses cyclosporine in pediatric stem cell transplant patients only as a case study to demonstrate the algorithm's performance, without reporting new quantitative PK parameter estimates (CL, V, ka, etc.) for the population. |
| popPK | Chryssafidis_2022_PAGE | relevant | 4 | 2 | The paper reports a pharmacokinetic model fit for cyclosporine with specific absorption duration (tau) values, but lacks explicit numeric values for standard disposition parameters like clearance or volume of distribution in the text provided. |
| popPK | CuquerellaGilabert_2022_PAGE | relevant | 8 | 3 | The study validates a PBPK model for cyclosporine using published in vivo data, reporting predictive ratios (Cmax, AUC) but lacking direct population PK parameter estimates (CL, V) in the evidence. |
| popPK | Sarem_2014_ACoP | irrelevant | 2 | 0 | The paper is a simulation study on the impact of sampling time deviations on AUC prediction accuracy, not a primary source of quantitative PK parameter values (CL, V, etc.) for cyclosporine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcyclosporine%5D&amp;body=Drug%3A%20cyclosporine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cyclosporine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 11:52 UTC</sub>
