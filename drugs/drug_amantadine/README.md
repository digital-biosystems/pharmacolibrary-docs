<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N04B&quot;,&quot;href&quot;:&quot;atc/N04B.md&quot;},{&quot;label&quot;:&quot;amantadine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Amantadine_Kornhuber2006_reference&quot;,&quot;label&quot;:&quot;Kornhuber_2006_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_amantadine/Amantadine_Kornhuber2006_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Amantadine_Riley2026_reference&quot;,&quot;label&quot;:&quot;Riley_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_amantadine/Amantadine_Riley2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# amantadine

- **generic name:** amantadine
- **ATC codes:** `N04BB01`
- **DrugBank:** [DB00915](https://go.drugbank.com/drugs/DB00915) · **PubChem:** [CID 2130](https://pubchem.ncbi.nlm.nih.gov/compound/2130)
- **molar mass:** 151.2487 g/mol (C10H17N) — DrugBank
- **groups:** approved, investigational

## About

Amantadine is a dopaminergic agent used to treat Parkinson's disease, associated dyskinesia, and influenza. It is given by mouth in forms such as tablets, capsules, and solutions. While its use for influenza is no longer recommended due to resistance, it remains in use for neurological conditions.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q409761](https://www.wikidata.org/wiki/Q409761), [Wikipedia](https://en.wikipedia.org/wiki/Amantadine?oldid=1384960190) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| amantadine | parent | 151.249 | C10H17N | DrugBank | [2130](https://pubchem.ncbi.nlm.nih.gov/compound/2130) | Aoki_1985, Kornhuber_2006, Riley_2026, Siao_2011, deVries_2019 |

## Start here

> **Riley_2026_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> healthy adult horses, n = 8. [Run it in the simulator](drugs/drug_amantadine/Amantadine_Riley2026_reference.md?tab=Simulation) · [record](drugs/drug_amantadine/Amantadine_Riley2026_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="365.0" y1="18" x2="365.0" y2="58" stroke="#ddd"/><text x="365.0" y="72" font-size="10" text-anchor="middle">100</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">1000</text><text x="184" y="34.0" font-size="11" text-anchor="end">Riley_2026 · V ·/kg</text><circle cx="426.1" cy="30.0" r="4" fill="#ef6c00"><title>Riley_2026 · V ·/kg: 223.3 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Kornhuber_2006 · V/F</text><circle cx="332.8" cy="46.0" r="4" fill="#ef6c00"><title>Kornhuber_2006 · V/F: 65.5 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. ·/kg: given per kg in the paper, shown for a 70 kg adult. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Aoki_1985_reference](drugs/drug_amantadine/Amantadine_Aoki1985_reference.md) | — | 1-compartment (no model) | 3 | Aoki FY et al., Amantadine kinetics in healthy elderly…, Clinical pharmacology and t… (1985) | [10.1038/clpt.1985.25](https://doi.org/10.1038/clpt.1985.25) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: unreported model parameter default(s): ka</sub> | [Kornhuber_2006_reference](drugs/drug_amantadine/Amantadine_Kornhuber2006_reference.md) | ▶ model + simulator | 1-compartment, oral | 3 | Kornhuber J et al., Pharmacokinetic characterization of ama…, Therapeutic drug monitoring (2006) | [10.1097/01.ftd.0000245390.48552.04](https://doi.org/10.1097/01.ftd.0000245390.48552.04) |
| <span class="pk-rf" hidden data-species="horse" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span><br><sub>blocking: unreported model parameter default(s): F</sub> | [Riley_2026_reference](drugs/drug_amantadine/Amantadine_Riley2026_reference.md) | ▶ model + simulator | 2-compartment, oral | 8 | Riley HL et al., Assessment of pharmacokinetic parameter…, BMC veterinary research (2026) | [10.1186/s12917-026-05672-9](https://doi.org/10.1186/s12917-026-05672-9) |
| <span class="pk-rf" hidden data-species="cat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (cat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cat</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Siao_2011_reference](drugs/drug_amantadine/Amantadine_Siao2011_reference.md) | — | 1-compartment (no model) | 5 | Siao KT et al., Pharmacokinetics of amantadine in cats, Journal of veterinary pharm… (2011) | [10.1111/j.1365-2885.2011.01278.x](https://doi.org/10.1111/j.1365-2885.2011.01278.x) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [deVries_2019_adjusted_p_value](drugs/drug_amantadine/Amantadine_deVries2019_adjusted_p_value.md) | — | 1-compartment (no model) | 4 | deVries T et al., Effects of Renal Impairment on the Phar…, CNS drugs (2019) | [10.1007/s40263-019-00651-1](https://doi.org/10.1007/s40263-019-00651-1) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ geometric_ls_mean](drugs/drug_amantadine/Amantadine_deVries2019_geometric_ls_mean.md) | — | 1-compartment (no model) | 4 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ group](drugs/drug_amantadine/Amantadine_deVries2019_group.md) | — | 1-compartment (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">in vitro</span> | [Fink_2021_SARS_CoV_2_replication_inhibition](drugs/drug_amantadine/pd_Fink_2021_SARS_CoV_2_replication_inhibition.md) | SARS-CoV-2 replication inhibition ← amantadine · inhibition effect | — | Fink K et al., Amantadine Inhibits SARS-CoV-2 In Vitro, Viruses (2021) | [10.3390/v13040539](https://doi.org/10.3390/v13040539) |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Yang_2025_CYP3A4](drugs/drug_amantadine/pd_Yang_2025_CYP3A4.md) | inhibition of CYP3A4 activity biomarker turnover ← amantadine | — | Yang J et al., Neural dysfunction, inflammatory disord…, Expert opinion on drug safe… (2025) | [10.1080/14740338.2025.2524400](https://doi.org/10.1080/14740338.2025.2524400) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **SLC22A1** | `Q40` · Fab | transport | [Becker_2011](drugs/drug_amantadine/pgx_Becker_2011_SLC22A1_Q40.md) | Becker ML et al., OCT1 polymorphism is associated with re…, Neurogenetics (2011) | [10.1007/s10048-010-0254-5](https://doi.org/10.1007/s10048-010-0254-5) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=amantadine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | brain | `MAOB` inhibitor | DrugBank actor |
| metabolism | liver | `SLC22A1` inhibitor/substrate/transport | DrugBank actor |
| metabolism | platelet | `MAOB` inhibitor | DrugBank actor |
| excretion | kidney | `SLC22A2` inhibitor/substrate | DrugBank actor |

<sub>Actors without a tissue in the table: CHRNA3 (target), CHRNA4 (target), CHRNA7 (target), DDC (inducer), DRD2 (target), GRIN3A (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 18:29 | 0:02 | 3/4/0 | 2/0/0 | 0/0/1 | 195/52 | einfracz / qwen3.8-27b | 38 | 2/30 | 38/0 | 0 |

## Coverage

- **PubMed hits:** 305 matched, 152 returned
- **screened:** 6  ·  **relevant:** 5
- **records:** 7  ·  extracted 0  ·  needs review 3  ·  rejected 4  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abd_2025 | irrelevant | 0 | 0 | The study focuses on the characterization of a novel peptide (shepherin II) and uses amantadine only as a reference comparator for antiviral activity, providing no pharmacokinetic parameters. |
| PGx | Abd_2025 | not_relevant | 0 | 0 | The paper reports in vitro antiviral activity against HAV and mentions amantadine only for comparison; it does not describe any pharmacogenomic effects on PK/PD parameters of amantadine. |
| popPK | Achilli_2026 | irrelevant | 0 | 0 | Computational neuroscience study of GABAergic modulation in disorders of consciousness; no PK parameters for amantadine (zolpidem only mentioned, no disposition values). |
| popPK | Al-Salahi_2019 | irrelevant | 0 | 0 | The paper is an in-vitro virology and molecular docking study where amantadine is used only as a reference comparator for anti-HAV activity; no pharmacokinetic parameters are reported. |
| PGx | Al-Salahi_2019 | not_relevant | 0 | 0 | The paper focuses on in vitro anti-HAV activity and molecular docking of new compounds, using amantadine only as a control, with no reporting on pharmacogenomic effects. |
| popPK | Anwar_2021 | irrelevant | 0 | 0 | The paper is a review discussing the repurposing of drugs for COVID-19 in Parkinson's patients and does not report any original quantitative pharmacokinetic parameters for amantadine. |
| PGx | Anwar_2021 | not_relevant | 0 | 0 | The paper is a review discussing drug repurposing for COVID-19 in Parkinson's patients and does not report any pharmacogenomic analysis or genetic variant effects on amantadine's pharmacokinetics or pharmacodynamics. |
| popPK | Aoki_1985 | relevant | 9 | 4 | Study reports amantadine pharmacokinetic parameters in humans, but specific numeric values for clearance, volume, and ka are not listed, only half-life and qualitative trends. |
| PGx | Aoki_1985 | not_relevant | 0 | 0 | The study investigates age-related changes in amantadine kinetics but does not report any pharmacogenomic (genetic) effects on PK or PD parameters. |
| popPK | Aoki_1985_2 | irrelevant | 1 | 0 | The study reports steady-state trough plasma concentrations and concentration-effect relationships but lacks a pharmacokinetic model, half-life, clearance, or volume of distribution. |
| PGx | Aoki_1985_2 | not_relevant | 0 | 0 | The study investigates dose-concentration relationships and antiviral efficacy in healthy adults but does not assess any genetic variants or pharmacogenomic effects. |
| popPK | Bates_2008 | irrelevant | 0 | 0 | The study is an in-vitro/isolated perfused lung experiment focusing on surfactant protein biology, using amantadine only as a pharmacological inhibitor of endocytosis rather than measuring its pharmacokinetic parameters. |
| PGx | Bates_2008 | not_relevant | 0 | 0 | The paper studies lung surfactant clearance in mice and uses amantadine only as a tool inhibitor of endocytosis, not to study the PK/PD of amantadine itself in relation to human pharmacogenomics. |
| popPK | Berg_2003 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the antiviral efficacy of amantadine in chronic hepatitis C and contains no pharmacokinetic parameters. |
| PGx | Berg_2003 | not_relevant | 0 | 0 | The study evaluates the clinical efficacy of amantadine as an antiviral agent in hepatitis C patients, rather than investigating the influence of human gene variants on the pharmacokinetics or pharmacodynamics of amantadine. |
| popPK | Bizollon_2005 | irrelevant | 0 | 0 | This is a clinical efficacy study evaluating the antiviral activity of amantadine, with no pharmacokinetic parameters (CL, V, t1/2) reported. |
| PGx | Bizollon_2005 | not_relevant | 0 | 0 | The paper reports clinical outcomes of triple antiviral therapy and does not investigate pharmacogenomic effects on amantadine's pharmacokinetics or pharmacodynamics. |
| popPK | Breitinger_2016 | irrelevant | 0 | 0 | The study is an in vitro patch-clamp analysis of HCV p7 channels using amantadine as a pharmacological inhibitor to measure IC50, not a pharmacokinetic study. |
| PGx | Breitinger_2016 | not_relevant | 1 | 10 | The study evaluates pharmacogenomic differences in the sensitivity of the viral ion channel (p7) to amantadine, which is a mechanism of antiviral action, not a pharmacokinetic or pharmacodynamic parameter in the clinical human context. |
| popPK | Brigham_2018 | irrelevant | 3 | 0 | The study reports Pharmacodynamic (PD) parameters (EC50) rather than Quantitative Pharmacokinetic (PK) disposition parameters (CL, V, ka, etc.), and no numeric PK values are present in the evidence. |
| PGx | Brigham_2018 | not_relevant | 0 | 0 | The study describes species-specific PK/PD relationships and a plasma concentration target but does not investigate gene variants or genotypes affecting these parameters. |
| popPK | Brooks_2012 | irrelevant | 0 | 0 | The study investigates the antiviral activity (EC50) of arbidol in vitro and in vivo, using amantadine only as a comparator for antiviral potency rather than for pharmacokinetic parameters. |
| PGx | Brooks_2012 | not_relevant | 0 | 0 | The paper investigates the antiviral activity of arbidol and does not report pharmacogenomic effects on amantadine. |
| PGx | Cacabelos_2017 | not_relevant | 2 | 1 | General PD pharmacogenomics review; amantadine only listed as a drug with no gene-variant effect on its PK/PD parameters reported. |
| popPK | Campos_2025 | irrelevant | 0 | 0 | The paper is a mechanistic and antiviral study where amantadine is used only as a comparator drug; no pharmacokinetic parameters for amantadine are reported. |
| PGx | Campos_2025 | not_relevant | 0 | 0 | The paper discusses the synthesis and antiviral activity of benzoxazoles, only comparing their potency to amantadine without reporting pharmacogenomic effects on its PK/PD parameters. |
| popPK | Capó_2025 | irrelevant | 0 | 0 | This is a review of NMDA receptors in CNS disorders; amantadine is not the subject drug and no PK parameters appear. |
| popPK | Cedarbaum_1987 | irrelevant | 2 | 0 | This is a review article that discusses clinical pharmacokinetics qualitatively without reporting original quantitative disposition parameters (e.g., specific CL, V, or ka values) for amantadine. |
| PGx | Cedarbaum_1987 | not_relevant | 1 | 0 | The paper is a general review of anti-Parkinsonian drug PK/PD and does not report any gene variant or genotype affecting amantadine parameters. |
| popPK | Channar_2018 | irrelevant | 0 | 0 | The study focuses on the synthesis and in vitro carbonic anhydrase II inhibition activity of amantadine-based analogs, not the pharmacokinetics of amantadine itself. |
| PGx | Channar_2018 | not_relevant | 0 | 0 | The paper describes in vitro enzyme inhibition (CAII) and molecular docking of amantadine derivatives, reporting no pharmacogenomic effects on PK or PD. |
| popPK | Chen_2012 | irrelevant | 0 | 0 | The paper is a meta-analysis of clinical efficacy in hepatitis C patients and contains no pharmacokinetic parameters or disposition data for amantadine. |
| PGx | Chen_2012 | not_relevant | 0 | 0 | The paper examines drug-drug interactions (efficacy of interferon therapy) and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of amantadine. |
| popPK | Contin_2022 | irrelevant | 0 | 0 | This is a levodopa pharmacokinetic study; amantadine is not the subject drug and no amantadine parameters appear. |
| popPK | Costello_2023 | irrelevant | 0 | 0 | This is a clinical study of depression symptoms in Parkinson's disease; amantadine is only one co-analyzed medication class with no PK parameters reported. |
| popPK | Dang_2014 | irrelevant | 0 | 0 | Amantadine is only mentioned as a resistance comparator; no PK parameters for amantadine are reported. |
| popPK | Danysz_1994 | irrelevant | 2 | 0 | The study is a pharmacodynamic comparison of antiparkinsonian activity in rats; while plasma levels were measured to correlate with behavior, no quantitative disposition parameters (CL, V, ka, half-life) are reported in the provided evidence. |
| PGx | Danysz_1994 | not_relevant | 0 | 0 | The paper compares pharmacodynamics and plasma levels in animals but does not report any gene variant or genotype effects on amantadine PK/PD. |
| popPK | Daruich_2010 | irrelevant | 0 | 0 | The paper is a review of hepatitis C treatment where amantadine is mentioned only as a co-administered agent with controversial efficacy, and no pharmacokinetic parameters for amantadine are reported. |
| PGx | Daruich_2010 | not_relevant | 0 | 0 | The text discusses standard treatment regimens and general properties of drugs like PEG IFNa and Ribavirin for Hepatitis C, without reporting any pharmacogenomic effects on the PK/PD of amantadine. |
| popPK | Dong_2020 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic and structure-activity relationship analysis of novel pinane oxime derivatives, containing no pharmacokinetic data for amantadine. |
| PGx | Dong_2020 | not_relevant | 0 | 0 | The paper reports the design and synthesis of novel anti-influenza compounds (pinane oxime derivatives) and their in vitro activity against the M2 proton channel; it does not mention amantadine or any pharmacogenomic effects on PK/PD parameters. |
| popPK | Dong_2025 | irrelevant | 0 | 0 | This is a medicinal chemistry and in-vitro virology study of new adamantane derivatives, not a pharmacokinetic study of amantadine itself. |
| PGx | Dong_2025 | not_relevant | 0 | 0 | The paper reports in vitro antiviral activity and predicted ADMET properties of new compounds, not the effect of human genetic variants on amantadine pharmacokinetics or pharmacodynamics. |
| popPK | Ehrhardt_2007 | irrelevant | 0 | 0 | The study is an in vitro virology investigation focusing on the anti-influenza activity of a plant extract, with amantadine serving only as a comparator agent for viral resistance, not as a subject of pharmacokinetic analysis. |
| PGx | Ehrhardt_2007 | not_relevant | 0 | 0 | The paper focuses on the antiviral activity of a plant extract and mentions amantadine only as a comparator for resistance development, without reporting any pharmacogenomic effects on its PK or PD. |
| PGx | Ehrhardt_2013 | not_relevant | 0 | 0 | Paper studies a plant extract's antiviral activity; amantadine is only a resistance-development reference, with no gene variant/genotype effect on PK or PD parameters. |
| popPK | Engler_2004 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy and safety of amantadine for HCV treatment, and it does not report any pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| PGx | Engler_2004 | not_relevant | 0 | 0 | The paper reports on the clinical efficacy of interferon/ribavirin/amantadine therapy for HCV and does not contain any data on pharmacogenomics or changes in pharmacokinetic parameters related to genetic variants. |
| popPK | Fernández-Llaneza_2025 | irrelevant | 0 | 0 | This is a drug-safety knowledge aggregation study on AKI potential; amantadine is only listed among drugs and no PK parameters appear. |
| popPK | Fletcher_1994 | irrelevant | 1 | 0 | The paper is a narrative review discussing gender differences generally and mentions amantadine only as a qualitative example of interaction without reporting any quantitative PK parameters for amantadine. |
| PGx | Fletcher_1994 | not_relevant | 0 | 0 | The paper discusses gender differences and drug-drug interactions (quinidine/quinine) regarding amantadine, but does not report a pharmacogenomic effect (gene variant/genotype) on PK or PD parameters. |
| popPK | Freudenthaler_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of memantine, not amantadine. |
| PGx | Freudenthaler_1998 | not_relevant | 0 | 0 | The paper discusses the influence of urine pH and flow on memantine, not a pharmacogenomic effect on amantadine. |
| popPK | Fridman_2019 | irrelevant | 0 | 0 | The study is a Phase 0 PET imaging trial evaluating presynaptic dopamine deficits, not a pharmacokinetic study of amantadine, and amantadine is only mentioned as a background comparator. |
| PGx | Fridman_2019 | not_relevant | 0 | 0 | The paper investigates a presynaptic dopamine deficit in minimally conscious state patients and the effects of DOPA/dextroamphetamine, but it does not report any pharmacogenomic effects (gene variants) on the PK or PD parameters of amantadine. |
| popPK | Gaeta_2001 | irrelevant | 0 | 0 | The study is a clinical efficacy trial for hepatitis C treatment and does not report any pharmacokinetic parameters for amantadine. |
| PGx | Gaeta_2001 | not_relevant | 0 | 0 | The paper evaluates the clinical efficacy of adding amantadine to interferon in hepatitis C patients but does not investigate any genetic variants, genotypes, or their effects on amantadine pharmacokinetics or pharmacodynamics. |
| popPK | Gordon_2017 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study of copper complexes as influenza M2 inhibitors, with no pharmacokinetic parameters for amantadine. |
| PGx | Gordon_2017 | not_relevant | 0 | 0 | The paper reports on the efficacy of copper complexes against influenza A M2 mutants and does not mention amantadine pharmacokinetics or pharmacodynamics. |
| popPK | Gosseries_2014 | irrelevant | 1 | 0 | The paper is a narrative review of clinical outcomes for disorders of consciousness and lacks original quantitative pharmacokinetic parameter data for amantadine. |
| PGx | Gosseries_2014 | not_relevant | 0 | 0 | The paper is a systematic review of clinical efficacy for disorders of consciousness and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Guo_2025 | irrelevant | 0 | 0 | The paper is a proteome-wide Mendelian randomization study identifying lymphoma drug targets (FCRL3, LY9) and does not contain any pharmacokinetic data or parameters for amantadine. |
| PGx | Guo_2025 | not_relevant | 0 | 0 | The paper discusses lymphoma therapeutic targets and does not report pharmacogenomic effects on the PK/PD of amantadine. |
| popPK | Helbling_2002 | irrelevant | 0 | 0 | This is a clinical efficacy trial for chronic hepatitis C treatment and does not report any pharmacokinetic parameters for amantadine. |
| PGx | Helbling_2002 | not_relevant | 0 | 0 | The paper evaluates the clinical efficacy of amantadine in treating hepatitis C but does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters based on gene variants. |
| popPK | Hu_2017 | irrelevant | 0 | 0 | The paper describes the antiviral efficacy of a new M2 channel blocker, using amantadine only as a background comparator or context for resistance, and reports no pharmacokinetic parameters for amantadine. |
| PGx | Hu_2017 | not_relevant | 0 | 0 | The paper describes a new antiviral drug (M2-V27A channel blocker) targeting resistant viruses, not the pharmacogenomics of amantadine itself. |
| popPK | Idéo_2002 | irrelevant | 0 | 0 | The paper is a review of therapies for chronic hepatitis C that mentions amantadine only as part of ongoing clinical trials without reporting any quantitative pharmacokinetic parameters. |
| PGx | Idéo_2002 | not_relevant | 0 | 0 | The paper discusses hepatitis C treatments and amantadine in the context of HCV, not amantadine's pharmacokinetics/pharmacodynamics or pharmacogenomics. |
| popPK | Jaber_2021 | irrelevant | 0 | 0 | The paper models cortisol PK with a DNN absorption classifier; amantadine is only mentioned as an example of FDA guidance, with no amantadine PK parameters. |
| popPK | Jacob_2016 | irrelevant | 0 | 0 | The study is an in-vitro virology assay measuring viral resistance (EC50, mutations) to amantadine, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.). |
| PGx | Jacob_2016 | not_relevant | 0 | 0 | The paper reports viral resistance due to M2 protein mutations (S31N, V27A) in H5N1 influenza viruses, not human pharmacogenomic effects on amantadine PK/PD. |
| PGx | Jain_2022 | not_relevant | 0 | 0 | Systematic review of FA treatments; amantadine mentioned only as an intervention count, with no gene variant effects on PK/PD parameters. |
| popPK | Jalily_2016 | irrelevant | 0 | 0 | This is a mechanistic study of new influenza inhibitors where amantadine is used only as a comparator, with no pharmacokinetic data for amantadine. |
| PGx | Jalily_2016 | not_relevant | 0 | 0 | The paper describes the efficacy of new M2 ion channel inhibitors against influenza virus variants (e.g., S31N), which is a viral resistance mechanism, not a human pharmacogenomic effect on amantadine's pharmacokinetics or pharmacodynamics. |
| popPK | Jefferson_2014 | irrelevant | 0 | 0 | This is a Cochrane review of neuraminidase inhibitors (oseltamivir/zanamivir) efficacy; amantadine is not the subject and no PK parameters are reported. |
| popPK | Ji_2022 | irrelevant | 0 | 0 | The paper describes a supramolecular nanoparticle for plant disease control and mentions 1-adamantanamine (amantadine) only as a chemical trigger/competitor, not as the subject of a pharmacokinetic study. |
| PGx | Ji_2022 | not_relevant | 0 | 0 | The paper reports on the use of 1-adamantanamine hydrochloride as a chemical trigger for nanoparticle release in a plant pathogen context, not as a pharmacogenomic study of amantadine's PK/PD in humans. |
| popPK | Kamal_2015 | irrelevant | 0 | 0 | The study models the pharmacodynamics of oseltamivir on influenza virus, not the pharmacokinetics of amantadine. |
| PGx | Kamal_2015 | not_relevant | 0 | 0 | The paper concerns oseltamivir and influenza virus dynamics, not amantadine or pharmacogenomics. |
| popPK | Kamar_2006 | irrelevant | 0 | 0 | The paper is a review of HCV treatment strategies and mentions amantadine only as a monotherapy with clinical outcomes, containing no pharmacokinetic parameters. |
| PGx | Kamar_2006 | not_relevant | 0 | 0 | The paper discusses clinical treatment strategies for HCV in transplant patients and mentions amantadine only as a monotherapy for HCV, with no data on pharmacogenomics, PK, or PD. |
| popPK | Kang_2015 | irrelevant | 0 | 0 | The paper describes the synthesis and antiviral activity of novel compounds, using amantadine only as a comparative reference agent, and does not report any pharmacokinetic parameters. |
| PGx | Kang_2015 | not_relevant | 0 | 0 | The paper reports the antiviral activity of novel synthesized compounds, not the effect of a genetic variant on the pharmacokinetics or pharmacodynamics of amantadine. |
| popPK | Keating_2003 | irrelevant | 0 | 0 | The paper is a review of peginterferon-alpha-2a and ribavirin for hepatitis C, where amantadine is only mentioned as a co-administered antiviral agent, and no pharmacokinetic parameters for amantadine are reported. |
| PGx | Keating_2003 | not_relevant | 0 | 0 | The paper is a review of peginterferon-alpha-2a and ribavirin for hepatitis C and does not report any pharmacogenomic effects on the PK or PD parameters of amantadine. |
| popPK | Khalili_2000 | irrelevant | 0 | 0 | This is a clinical efficacy/safety study of amantadine in hepatitis C, not a pharmacokinetic study, and no PK parameters (CL, V, etc.) are reported. |
| PGx | Khalili_2000 | not_relevant | 0 | 0 | The paper compares two drug regimens for efficacy/safety and does not investigate the effect of gene variants on amantadine PK or PD. |
| popPK | Kim_2012 | irrelevant | 0 | 0 | The study is an in vitro virology experiment where amantadine is only used as a comparator antiviral agent, containing no pharmacokinetic data. |
| PGx | Kim_2012 | not_relevant | 0 | 0 | The paper reports in vitro antiviral activity of p-KG03 and compares it to amantadine, but does not investigate pharmacogenomic effects on amantadine's PK or PD. |
| popPK | Kinnings_2010 | irrelevant | 0 | 0 | This is a computational drug-target network study of M. tuberculosis with no pharmacokinetic parameters for amantadine (or any drug) reported. |
| popPK | Kok_2010 | irrelevant | 0 | 0 | The study investigates alpha-1 antitrypsin heterozygosity in HCV patients and does not report any pharmacokinetic parameters for amantadine, which is only mentioned as a treatment component. |
| PGx | Kok_2010 | not_relevant | 1 | 5 | The paper investigates the effect of A1AT heterozygosity on HCV treatment efficacy (SVR) generally, without reporting specific pharmacokinetic or pharmacodynamic parameters of amantadine itself. |
| PGx | Kornhuber_2006 | not_relevant | 0 | 0 | The paper reports population pharmacokinetic parameters for amantadine in brain tissue but does not analyze the impact of any gene variant or genotype on these parameters. |
| popPK | Kumar_2011 | irrelevant | 0 | 0 | The study characterizes in vitro antiviral efficacy of RTKIs and mentions amantadine only as a comparator for resistance emergence; no pharmacokinetic parameters are reported. |
| PGx | Kumar_2011 | not_relevant | 0 | 0 | The paper reports on the antiviral mechanisms of receptor tyrosine kinase inhibitors and does not report any pharmacogenomic effects on the pharmacokinetic or pharmacodynamic parameters of amantadine. |
| popPK | Lago_2022 | irrelevant | 0 | 0 | This is a schizophrenia drug-target/repurposing review; amantadine is not studied and no PK parameters appear. |
| popPK | Lake-Bakaar_2003 | irrelevant | 0 | 0 | The study analyzes viral kinetics (HCV RNA clearance) and does not report any pharmacokinetic parameters for the drug amantadine itself. |
| PGx | Lake-Bakaar_2003 | not_relevant | 0 | 0 | The paper studies the pharmacodynamic effects of amantadine on HCV RNA kinetics in a general population but does not report any effects of specific gene variants or genotypes on these parameters. |
| popPK | Li_2014 | irrelevant | 0 | 0 | The study is an in vitro transport interaction study where amantadine is used only as a probe substrate, and no pharmacokinetic parameters for amantadine are reported. |
| PGx | Li_2014 | not_relevant | 0 | 0 | The study investigates in vitro drug-drug transporter interactions involving amantadine, not the pharmacokinetic or pharmacodynamic effects of gene variants or genotypes on amantadine. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | Antiviral efficacy study of ABMA/DABMA; amantadine is only a comparator, no PK parameters reported. |
| popPK | Loustaud-Ratti_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ribavirin for predicting hepatitis C treatment response, and amantadine is only mentioned as a co-administered drug without any disposition parameters or values provided for it. |
| PGx | Loustaud-Ratti_2008 | not_relevant | 0 | 0 | The paper focuses on the PK/PD of ribavirin in relation to viral response and does not report pharmacogenomic effects on amantadine. |
| popPK | Luo_2024 | irrelevant | 0 | 0 | The paper describes a machine learning framework for CNS drug discovery in zebrafish and does not report pharmacokinetic parameters for amantadine. |
| PGx | Luo_2024 | not_relevant | 0 | 0 | The paper focuses on machine learning for drug discovery and does not discuss amantadine or pharmacogenomics. |
| popPK | Luo_2025 | irrelevant | 0 | 0 | The paper focuses on machine learning prediction of antiviral synergy and binding affinity for pimodivir and other drugs; amantadine is only mentioned as a drug with known resistance in the introduction, and no pharmacokinetic parameters for amantadine are reported. |
| PGx | Luo_2025 | not_relevant | 0 | 0 | The paper focuses on computational screening and validation of synergistic drug combinations (pimodivir with epinephrine/L-adrenaline) for anti-influenza therapy and does not involve amantadine or any pharmacogenomic analysis of gene variants affecting PK/PD parameters. |
| popPK | Ma_2024 | irrelevant | 0 | 0 | The paper focuses on the development of small-molecule degraders for the influenza virus PA protein and mentions amantadine only as a resistance strain marker, without reporting any pharmacokinetic parameters for amantadine. |
| PGx | Ma_2024 | not_relevant | 0 | 0 | The paper focuses on developing novel degraders to target the influenza PA protein and does not report any gene variant or genotype affecting the pharmacokinetics or pharmacodynamics of amantadine. |
| popPK | Maeda_1990 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment in rats focusing on penile erection mechanisms, with no pharmacokinetic parameters (CL, V, t1/2, etc.) for amantadine reported. |
| PGx | Maeda_1990 | not_relevant | 0 | 0 | The paper reports physiological effects of amantadine on penile erections in rats but contains no data on genetic variants, genotypes, or pharmacogenomic effects on PK/PD parameters. |
| popPK | Mangia_2001 | irrelevant | 0 | 0 | The study is a clinical efficacy trial for hepatitis C treatment and does not report pharmacokinetic parameters for amantadine. |
| PGx | Mangia_2001 | not_relevant | 0 | 0 | The study evaluates the efficacy of amantadine combination therapy for Hepatitis C and notes that HCV genotype predicts response to antivirals, but it does not report a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of amantadine itself. |
| popPK | Mao_2016 | irrelevant | 0 | 0 | The paper describes a pharmacodynamic model for levodopa (carbidopa-levodopa) in Parkinson's disease; amantadine is mentioned only as a permitted concomitant medication and is not the subject of PK analysis. |
| PGx | Mao_2016 | not_relevant | 0 | 0 | The paper analyzes the dose-response of carbidopa-levodopa (IPX066) and does not investigate the effect of gene variants on the PK or PD of amantadine. |
| popPK | Marcellin_2004 | irrelevant | 0 | 0 | The paper is a review of hepatitis C treatment strategies that mentions amantadine only as an investigational agent, without providing any pharmacokinetic data or quantitative disposition parameters. |
| PGx | Marcellin_2004 | not_relevant | 0 | 0 | The paper discusses the use of amantadine as a candidate for hepatitis C treatment but does not report any pharmacogenomic effects on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Matsubayashi_1997 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology experiment measuring receptor affinity (IC50), not pharmacokinetic disposition parameters. |
| PGx | Matsubayashi_1997 | not_relevant | 0 | 0 | The paper describes the direct pharmacological mechanism of amantadine on nicotinic receptors, not the impact of a gene variant on the drug's PK or PD parameters. |
| popPK | McHutchison_2004 | irrelevant | 0 | 0 | The paper is a review of hepatitis C management strategies that mentions amantadine only as a potential adjunctive immunomodulatory agent, without providing any pharmacokinetic data or quantitative disposition parameters. |
| PGx | McHutchison_2004 | not_relevant | 0 | 0 | The paper discusses amantadine only as a potential adjunctive therapy for hepatitis C and does not report any pharmacogenomic effects on its pharmacokinetics or pharmacodynamics. |
| popPK | Mehrbod_2021 | irrelevant | 0 | 0 | In-vitro antiviral screening of plant extracts; amantadine is only a positive-control comparator with no PK parameters. |
| popPK | Messiha_1991 | irrelevant | 0 | 0 | The study focuses on the interaction with chlorpromazine and brain neurotransmitter levels in mice, providing no pharmacokinetic parameters for amantadine. |
| PGx | Messiha_1991 | not_relevant | 2 | 0 | The study examines an interaction between two drugs in different mouse strains regarding motor activity and amine levels, but does not report a specific pharmacokinetic or pharmacodynamic parameter of amantadine itself as a function of a defined human gene variant. |
| popPK | Mindlin_2024 | irrelevant | 0 | 0 | The paper is a computational modeling study of consciousness using amantadine only as a pharmacological example; it contains no pharmacokinetic data. |
| PGx | Mindlin_2024 | not_relevant | 0 | 0 | The paper focuses on computational whole-brain modeling and does not report any pharmacogenomic effects on the PK or PD parameters of amantadine. |
| popPK | Morin_2014 | irrelevant | 0 | 0 | The paper is a review of animal models for Parkinson's disease and LID, and amantadine is mentioned only as a clinical treatment with modest benefit, not as the subject of a pharmacokinetic study. |
| PGx | Morin_2014 | not_relevant | 0 | 0 | The paper is a review of animal models for Parkinson's disease and does not report pharmacogenomic effects on amantadine PK/PD parameters. |
| popPK | Nagai_1992 | irrelevant | 0 | 0 | The paper studies plant flavonoids for anti-influenza activity, with amantadine only mentioned as a comparator for efficacy, not as a subject of PK analysis. |
| PGx | Nagai_1992 | not_relevant | 0 | 0 | The paper compares plant flavonoids to amantadine for anti-influenza activity but does not report pharmacogenomic effects on amantadine PK or PD parameters. |
| popPK | Nahata_1987 | irrelevant | 0 | 0 | The paper is a review of antiviral drug clinical use and contains no original quantitative pharmacokinetic parameters for amantadine. |
| PGx | Nahata_1987 | not_relevant | 0 | 0 | The text is a general overview of antiviral clinical use and does not report any pharmacogenomic effects or genotype-based PK/PD changes for amantadine. |
| popPK | Nomoto_2005 | irrelevant | 1 | 0 | The paper is a general review that mentions amantadine is renally excreted but provides no quantitative pharmacokinetic parameters (CL, V, etc.) for it. |
| PGx | Nomoto_2005 | not_relevant | 0 | 0 | The paper describes the renal excretion of amantadine and notes that renal function affects blood concentration, but does not report on any genetic variants, genotypes, or pharmacogenomic phenotypes altering its PK or PD. |
| PGx | Norkus_2015 | not_relevant | 0 | 0 | The paper reports pharmacokinetics in greyhound dogs but contains no information on gene variants, genotypes, or phenotypes. |
| PGx | Oguz_2005 | not_relevant | 0 | 0 | Clinical efficacy study of amantadine triple therapy in HCV; no gene variant or PK/PD parameter reported. |
| popPK | Ohk_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for sumatriptan, not amantadine; amantadine is only mentioned in passing in the discussion. |
| PGx | Ohk_2022 | not_relevant | 0 | 0 | The study evaluates the effect of sex (a demographic covariate) on the pharmacokinetics of sumatriptan, not a gene variant or genotype, and the drug in question is sumatriptan, not amantadine. |
| popPK | Okigbo_2019 | irrelevant | 0 | 0 | The study reports behavioral and neurorestorative outcomes in rats after TBI but does not provide quantitative pharmacokinetic parameters (CL, V, etc.) for amantadine. |
| PGx | Okigbo_2019 | not_relevant | 0 | 0 | The paper evaluates dose-dependent behavioral effects in rats without analyzing any genetic variants or pharmacogenomic influences on PK/PD parameters. |
| popPK | Othman_2024 | irrelevant | 0 | 0 | Study protocol about apomorphine/methylphenidate in brain injury; amantadine only mentioned as a comparator, no PK parameters reported. |
| popPK | Parsons_1999 | irrelevant | 1 | 0 | The study focuses on novel NMDA receptor antagonists (e.g., MRZ 2/579), using amantadine only as a reference compound for receptor binding assays and qualitative comparison. |
| PGx | Parsons_1999 | not_relevant | 0 | 0 | The paper characterizes novel NMDA receptor antagonists and compares them to memantine and amantadine, but it does not report any genetic variants or pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of amantadine. |
| popPK | Peeters_2004 | irrelevant | 0 | 0 | The paper is a mechanistic in vitro/pharmacological study focusing on receptor binding and dopaminergic modulation, not pharmacokinetic disposition parameters. |
| PGx | Peeters_2004 | not_relevant | 0 | 0 | The paper investigates the pharmacological mechanism of action (sigma 1 receptor interaction) of amantadine in vitro and in vivo, but does not report any genetic variants or pharmacogenomic effects on PK/PD parameters. |
| popPK | Piai_2003 | irrelevant | 0 | 0 | This is a clinical efficacy study evaluating viral response to antiviral therapy, not a pharmacokinetic study reporting disposition parameters for amantadine. |
| PGx | Piai_2003 | not_relevant | 0 | 0 | The paper reports clinical efficacy (virological response) in a specific HCV genotype population but does not assess pharmacokinetic or pharmacodynamic parameters modulated by gene variants. |
| popPK | Puoti_2004 | irrelevant | 0 | 0 | The paper is a clinical efficacy trial of antiviral therapy where amantadine is a co-administered drug, not a pharmacokinetic study of amantadine itself. |
| PGx | Puoti_2004 | not_relevant | 0 | 0 | The study evaluates the efficacy of amantadine in an antiviral regimen and does not report any pharmacokinetic or pharmacodynamic effects linked to genetic variants or phenotypes. |
| popPK | Quinn_1984 | irrelevant | 0 | 0 | The paper is a review of Parkinson's disease treatments that mentions amantadine only as a historical agent, providing no quantitative pharmacokinetic parameters for it. |
| PGx | Quinn_1984 | not_relevant | 0 | 0 | The paper is a general review of anti-parkinsonian drugs and does not report any specific pharmacogenomic effects or genetic associations with PK/PD parameters. |
| popPK | Rahman_2017 | irrelevant | 0 | 0 | The paper is an in-vitro virology study assessing drug resistance (EC50), not a pharmacokinetic study reporting disposition parameters for amantadine. |
| PGx | Rahman_2017 | not_relevant | 0 | 0 | The paper describes viral genetic mutation (M2 protein) causing drug resistance, not a human pharmacogenomic variant affecting PK or PD. |
| popPK | Reis_2026 | irrelevant | 0 | 0 | In vitro antiviral study of eugenol-derived Mannich bases; amantadine is only a reference control for CHIKV assays, with no PK parameters for amantadine. |
| popPK | Rosales-Mendoza_2020 | irrelevant | 0 | 0 | This is a review on algal antiviral compounds; amantadine is not the subject drug and no PK parameters for it appear. |
| popPK | Salomon_2014 | irrelevant | 0 | 0 | This is an in-vitro transport study where amantadine is used only as an inhibitory probe to characterize organic cation transporters, not to report PK parameters for amantadine itself. |
| PGx | Salomon_2014 | not_relevant | 0 | 0 | The paper characterizes the NCI-H441 cell line as an in vitro model for lung epithelial transport, using amantadine only as an inhibitor of organic cation uptake, and does not report pharmacogenomic effects on amantadine PK or PD parameters. |
| popPK | Sargent_2020 | irrelevant | 0 | 0 | The paper studies anticholinergic burden in a cohort for cognitive impairment and contains no pharmacokinetic parameters or data for amantadine. |
| PGx | Sargent_2020 | not_relevant | 0 | 0 | The paper analyzes the association between anticholinergic drug burden and cognitive/physical outcomes, not the pharmacogenomics of amantadine. |
| PGx | Siao_2011 | not_relevant | 0 | 0 | The study characterizes PK in cats but does not investigate the effect of gene variants, genotypes, or phenotypes on amantadine pharmacokinetics. |
| popPK | Siao_2012 | irrelevant | 2 | 0 | The study is a pharmacodynamic interaction study in cats where amantadine is used as a probe to assess oxymorphone efficacy, and no PK parameters (CL, V, t1/2) are reported, only a maintained plasma concentration. |
| PGx | Siao_2012 | not_relevant | 0 | 0 | The study investigates the pharmacodynamic interaction between amantadine and oxymorphone in cats, not the effect of a specific gene variant or genotype on amantadine's PK/PD parameters. |
| popPK | Siena_1988 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of an immunotoxin (OKT1-SAP) in monkeys, with amantadine mentioned only as an in-vitro potentiator, not as the subject of a PK study. |
| PGx | Siena_1988 | not_relevant | 0 | 0 | The paper describes the in vitro enhancement of an immunotoxin's potency by amantadine in animal models, not a pharmacogenomic effect of a gene variant on amantadine's PK or PD in humans. |
| popPK | Silva-Reis_2023 | irrelevant | 0 | 0 | The study focuses on the synthesis and pharmacological evaluation (receptor binding/efficacy) of amantadine conjugates, not pharmacokinetic disposition. |
| PGx | Silva-Reis_2023 | not_relevant | 0 | 0 | The paper reports the pharmacological characterization of amantadine bioconjugates at D2 receptors, not the impact of a gene variant on amantadine's pharmacokinetic or pharmacodynamic parameters. |
| popPK | Smee_2002 | irrelevant | 0 | 0 | The study evaluates in-vitro antiviral activity and cytotoxicity (EC50/IC50) in cells, not pharmacokinetic parameters such as clearance, volume, or half-life. |
| PGx | Smee_2002 | not_relevant | 0 | 0 | The paper compares laboratory methods for measuring antiviral activity and toxicity, reporting no genetic variation or pharmacogenomic effects on PK/PD parameters for amantadine. |
| popPK | Spilovska_2016 | irrelevant | 0 | 0 | The paper is a review of adamantane derivatives and does not contain original quantitative pharmacokinetic parameter values for amantadine. |
| PGx | Spilovska_2016 | not_relevant | 0 | 0 | The paper is a general review of adamantane derivatives and does not report specific pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Steinmann_2007 | irrelevant | 0 | 0 | The study investigates the antiviral mechanism of action of amantadine in vitro against Hepatitis C virus, not its pharmacokinetics or disposition parameters. |
| PGx | Steinmann_2007 | not_relevant | 0 | 0 | The paper investigates antiviral efficacy against HCV but does not report any pharmacogenomic effects on amantadine PK/PD parameters. |
| popPK | Sugaya_2000 | irrelevant | 0 | 0 | The paper is a review of the pathogenesis and clinical treatment of influenza encephalopathy and does not contain any pharmacokinetic studies or quantitative disposition parameters for amantadine. |
| PGx | Sugaya_2000 | not_relevant | 0 | 0 | The paper discusses the pathogenesis and treatment of influenza encephalopathy, mentioning amantadine use but reporting no pharmacogenomic data or genotype-specific effects on its pharmacokinetics or pharmacodynamics. |
| popPK | Sugaya_2012 | irrelevant | 0 | 0 | The study reports pharmacokinetics for peramivir, not amantadine. |
| PGx | Sugaya_2012 | not_relevant | 0 | 0 | The paper focuses on peramivir (not amantadine) and does not report any gene-variant or genotype-based pharmacokinetic/pharmacodynamic effects. |
| popPK | Syvälahti_1988 | irrelevant | 0 | 0 | The paper describes in vitro muscarinic receptor binding affinity (IC50) for amantadine, not pharmacokinetic disposition parameters like clearance or volume of distribution. |
| PGx | Syvälahti_1988 | not_relevant | 0 | 0 | The paper reports in vitro binding affinities of antiparkinsonian drugs to muscarinic receptors in rat tissues and does not investigate genetic variants or pharmacogenomic effects. |
| popPK | Tang_2024 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on CYP enzyme expression in HepaRG cells and does not report pharmacokinetic parameters for amantadine, which is only mentioned as a co-administered drug. |
| PGx | Tang_2024 | not_relevant | 0 | 0 | The paper investigates the effect of total saikosaponins on CYP enzyme expression in HepaRG cells, not a pharmacogenomic effect on amantadine pharmacokinetics or pharmacodynamics. |
| popPK | Teuber_2003 | irrelevant | 0 | 0 | The study is a clinical efficacy trial for hepatitis C treatment where amantadine is used as a therapeutic agent, and no pharmacokinetic parameters (CL, V, half-life, etc.) are reported. |
| PGx | Teuber_2003 | not_relevant | 0 | 0 | The study evaluates clinical efficacy (virologic response) in a general population and does not analyze the impact of genetic variants on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Thomas_2004 | irrelevant | 0 | 0 | The paper studies imatinib transport in cell lines, using amantadine only as a mechanism-based inhibitor of hOCT1 rather than as the subject drug for PK parameter estimation. |
| PGx | Thomas_2004 | not_relevant | 0 | 0 | The paper studies imatinib transport and resistance mechanisms; amantadine is mentioned only as a control inhibitor for hOCT1, not as the subject of a pharmacogenomic study. |
| popPK | Thuluvath_2004 | irrelevant | 0 | 0 | The study is a clinical trial assessing the therapeutic efficacy of amantadine in chronic hepatitis C and does not report any pharmacokinetic parameters such as clearance or volume of distribution. |
| PGx | Thuluvath_2004 | not_relevant | 0 | 0 | The paper reports clinical efficacy of amantadine in treating hepatitis C but contains no pharmacogenomic data linking gene variants to PK or PD parameters of amantadine. |
| popPK | Tokmakjian_2026 | irrelevant | 0 | 0 | This is a C. elegans CAD defense/metabolism study with no amantadine PK parameters; amantadine is not even a subject drug here. |
| popPK | Tonelli_2017 | irrelevant | 0 | 0 | The study focuses on the antiviral efficacy and DHFR inhibition of cycloguanil analogues; amantadine is mentioned only as a comparator drug, and no pharmacokinetic parameters are reported. |
| PGx | Tonelli_2017 | not_relevant | 0 | 0 | The paper investigates the activity of new antiviral compounds against influenza and RSV, with no analysis of how a genetic variant affects the pharmacokinetics or pharmacodynamics of amantadine. |
| popPK | Uyama_2007 | irrelevant | 0 | 0 | The study investigates the virological efficacy (SVR rate) of amantadine as a triple therapy for hepatitis C, but does not report any pharmacokinetic parameters such as clearance or volume. |
| PGx | Uyama_2007 | not_relevant | 0 | 0 | The paper investigates the clinical efficacy of amantadine in treating hepatitis C but does not report any pharmacokinetic or pharmacodynamic parameters or their modulation by genetic variants. |
| popPK | Vamecq_1998 | irrelevant | 0 | 0 | The paper investigates anti-HIV activity and anticonvulsant properties of phthalimide derivatives in vitro/in mice, and amantadine is only mentioned as a comparator with no PK parameters reported. |
| PGx | Vamecq_1998 | not_relevant | 0 | 0 | The paper reports anti-HIV activity and anticonvulsant doses in mice for new phthalimide compounds, but does not report pharmacogenomic effects on PK or PD parameters for amantadine. |
| popPK | Venuto_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for isradipine, not amantadine. |
| PGx | Venuto_2021 | not_relevant | 0 | 0 | The paper focuses on isradipine in Parkinson's disease and does not report on amantadine or any pharmacogenomic effects. |
| popPK | Vrolijk_2004 | irrelevant | 0 | 0 | The paper is a review of hepatitis C treatment history and mentions amantadine only as a therapeutic adjunct without reporting any pharmacokinetic parameters or values. |
| PGx | Vrolijk_2004 | not_relevant | 0 | 0 | The paper discusses amantadine only as an adjunctive therapy for hepatitis C with no evidence of conclusive efficacy, and it does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of amantadine. |
| popPK | Wang_2009 | irrelevant | 0 | 0 | The study is a mechanistic/structure-activity investigation of M2 channel inhibition in vitro, not a pharmacokinetic study of amantadine. |
| PGx | Wang_2009 | not_relevant | 0 | 0 | The paper reports structural and dynamic effects of a new inhibitor on the M2 protein, not pharmacogenomic effects on amantadine PK/PD. |
| popPK | Wu_2015 | irrelevant | 0 | 0 | Medicinal chemistry study of isocyanide antiviral analogues; amantadine is only a comparator with EC50 potency data, no PK disposition parameters. |
| popPK | Xiao_2021 | irrelevant | 0 | 0 | The study focuses on the design and synthesis of new influenza neuraminidase inhibitors, using amantadine only as a reference compound for comparative bioassay, with no pharmacokinetic data reported. |
| PGx | Xiao_2021 | not_relevant | 0 | 0 | The paper describes the synthesis of novel neuraminidase inhibitors and does not report pharmacogenomic data for amantadine. |
| PGx | Yang_2010 | not_relevant | 0 | 0 | In vitro antiviral drug combination study with no gene variant/genotype/phenotype effects on amantadine PK or PD parameters. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The study is a pharmacovigilance and network toxicology analysis of adverse drug events, reporting no quantitative pharmacokinetic parameters such as clearance or volume. |
| PGx | Yang_2025 | not_relevant | 0 | 0 | The paper analyzes adverse drug events and toxicological mechanisms using FAERS data and network toxicology, but does not report any pharmacogenomic effect of a gene variant on a PK or PD parameter of amantadine. |
| popPK | Younossi_2003 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy and safety of amantadine in hepatitis C treatment, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Younossi_2003 | not_relevant | 0 | 0 | The paper evaluates the clinical efficacy of a triple therapy regimen but does not report pharmacogenomic effects or any data on genetic variants influencing pharmacokinetics or pharmacodynamics of amantadine. |
| popPK | Yu_2019 | irrelevant | 0 | 0 | The paper reports antiviral activity (EC50) of new compounds with amantadine as a reference drug, not pharmacokinetic parameters for amantadine. |
| PGx | Yu_2019 | not_relevant | 0 | 0 | The paper describes the design and synthesis of new antiviral compounds and compares their activity to amantadine, but does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of amantadine. |
| popPK | Yukawa_2002 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for haloperidol, not amantadine, which is only mentioned as a co-administered drug. |
| PGx | Yukawa_2002 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of haloperidol, not amantadine. |
| popPK | Zarubaev_2015 | irrelevant | 0 | 0 | The paper studies a novel camphor-based compound (camphecene) and only mentions amantadine as a comparator for viral resistance, without reporting any pharmacokinetic parameters for amantadine. |
| PGx | Zarubaev_2015 | not_relevant | 0 | 0 | The paper reports on the antiviral efficacy of a novel compound (camphecene) and does not investigate the pharmacokinetics or pharmacodynamics of amantadine or any gene variants. |
| popPK | Zhan_2012 | irrelevant | 0 | 0 | This paper is a study of novel thiazolylthioacetamide derivatives as antivirals where amantadine is used only as a comparator drug, and no PK parameters are reported. |
| PGx | Zhan_2012 | not_relevant | 0 | 0 | The paper reports the synthesis and antiviral activity of new thiazolylthioacetamide derivatives, comparing them to amantadine, but does not investigate the pharmacogenomics of amantadine or how genetic variants affect its PK/PD. |
| popPK | unknown_2017 | irrelevant | 0 | 0 | no_text gate: only 20 chars of text extracted (&lt; 400) |
| PGx | unknown_2017 | not_relevant | 0 | 0 | The text is only a header for a conference meeting and contains no scientific content, drug names, or pharmacogenomic data. |
| popPK | van_2010 | irrelevant | 0 | 0 | This is a clinical efficacy trial for Hepatitis C treatment and does not report any pharmacokinetic parameters (CL, V, t1/2) for amantadine. |
| PGx | van_2010 | not_relevant | 0 | 0 | The study evaluates the clinical efficacy (sustained viral response) of amantadine in hepatitis C patients, not the effect of a gene variant on the PK or PD parameters of amantadine itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bamantadine%5D&amp;body=Drug%3A%20amantadine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_amantadine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 18:24 UTC</sub>
