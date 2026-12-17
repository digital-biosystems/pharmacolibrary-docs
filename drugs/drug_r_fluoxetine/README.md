<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;(R)-Fluoxetine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;RFluoxetine_Shoaib2025_reference&quot;,&quot;label&quot;:&quot;Shoaib_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_r_fluoxetine/RFluoxetine_Shoaib2025_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# (R)-Fluoxetine

- **generic name:** (R)-Fluoxetine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB08472](https://go.drugbank.com/drugs/DB08472) · **PubChem:** [CID 1548970](https://pubchem.ncbi.nlm.nih.gov/compound/1548970)
- **molar mass:** 309.3261 g/mol (C17H18F3NO) — DrugBank

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| norfluoxetine | metabolite | 295.304 | C16H16F3NO | PubChem | [4541](https://pubchem.ncbi.nlm.nih.gov/compound/4541) | Han_2025 |
| r_fluoxetine (fluoxetine) | metabolite | 309.326 | C17H18F3NO | DrugBank | [1548970](https://pubchem.ncbi.nlm.nih.gov/compound/1548970) | Díaz-Tufinio_2023, Han_2025, Shoaib_2025 |

## Start here

> **Shoaib_2025_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> Sprague-Dawley rats. [Run it in the simulator](drugs/drug_r_fluoxetine/RFluoxetine_Shoaib2025_reference.md?tab=Simulation) · [record](drugs/drug_r_fluoxetine/RFluoxetine_Shoaib2025_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Shoaib_2025_reference](drugs/drug_r_fluoxetine/RFluoxetine_Shoaib2025_reference.md) | ▶ model + simulator | 1-compartment, IV | 4 | Shoaib M et al., Synthesis and optimization of fluoxetin…, Daru : journal of Faculty o… (2025) | [10.1007/s40199-025-00561-2](https://doi.org/10.1007/s40199-025-00561-2) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C2_base_Q32 failed (ratio 15.92)</sub> | [Díaz-Tufinio_2023_reference](drugs/drug_r_fluoxetine/RFluoxetine_DazTufinio2023_reference.md) | — | 1-compartment (no model) | 5 | Díaz-Tufinio CA et al., Pharmacogenetic Variants Associated wit…, Journal of personalized med… (2023) | [10.3390/jpm13091352](https://doi.org/10.3390/jpm13091352) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Han_2025_reference](drugs/drug_r_fluoxetine/RFluoxetine_Han2025_reference.md) | — | parent + metabolite (no model) | 1 | Han B et al., Bridging Literature and Real-World Evid…, Pharmaceutics (2025) | [10.3390/pharmaceutics17121516](https://doi.org/10.3390/pharmaceutics17121516) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Sung_2008_Kv3_1_block](drugs/drug_r_fluoxetine/pd_Sung_2008_Kv3_1_block.md) | Kv3.1 open-channel block binding kinetics ← fluoxetine · inhibition effect | — | Sung MJ et al., Open channel block of Kv3.1 currents by…, Journal of pharmacological… (2008) | [10.1254/jphs.fp0070759](https://doi.org/10.1254/jphs.fp0070759) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Sung_2008_Kv3_1_current](drugs/drug_r_fluoxetine/pd_Sung_2008_Kv3_1_current.md) | Kv3.1 whole-cell current inhibition ← fluoxetine · direct sigmoid Emax (Hill) effect | — | Sung MJ et al., Open channel block of Kv3.1 currents by…, Journal of pharmacological… (2008) | [10.1254/jphs.fp0070759](https://doi.org/10.1254/jphs.fp0070759) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Tang_2001_Ca2_i](drugs/drug_r_fluoxetine/pd_Tang_2001_Ca2_i.md) | [Ca2+]i ← fluoxetine · direct Emax (saturable) effect | — | Tang KY et al., Fluoxetine-induced Ca2+ signals in Madi…, Naunyn-Schmiedeberg's archi… (2001) | [10.1007/s002100000337](https://doi.org/10.1007/s002100000337) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span> | [Choi_2001_Kv3_1](drugs/drug_r_fluoxetine/pd_Choi_2001_Kv3_1.md) | Kv3.1 current inhibition ← r_fluoxetine · direct sigmoid Emax (Hill) effect | — | Choi BH et al., Effects of norfluoxetine, the major met…, Neuropharmacology (2001) | [10.1016/s0028-3908(01)00088-0](https://doi.org/10.1016/s0028-3908(01)00088-0) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Kecskeméti_2005_I_Ba](drugs/drug_r_fluoxetine/pd_Kecskem_ti_2005_I_Ba.md) | peak Ba2+ current through voltage-gated Ca2+ channels ← r_fluoxetine · direct sigmoid Emax (Hill) effect | — | Kecskeméti V et al., Norfluoxetine and fluoxetine have simil…, Brain research bulletin (2005) | [10.1016/j.brainresbull.2005.06.027](https://doi.org/10.1016/j.brainresbull.2005.06.027) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Mohamed_2024_IK](drugs/drug_r_fluoxetine/pd_Mohamed_2024_IK.md) | outward K+ current in vestibular calyx terminals ← fluoxetine · direct sigmoid Emax (Hill) effect | — | Mohamed NMM et al., Inhibition of Ionic Currents by Fluoxet…, International journal of mo… (2024) | [10.3390/ijms25168801](https://doi.org/10.3390/ijms25168801) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Mohamed_2024_INa](drugs/drug_r_fluoxetine/pd_Mohamed_2024_INa.md) | inward Na+ current in vestibular calyx terminals ← fluoxetine · direct sigmoid Emax (Hill) effect | — | Mohamed NMM et al., Inhibition of Ionic Currents by Fluoxet…, International journal of mo… (2024) | [10.3390/ijms25168801](https://doi.org/10.3390/ijms25168801) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Pacher_1999_D](drugs/drug_r_fluoxetine/pd_Pacher_1999_D.md) | arteriolar diameter ← r_fluoxetine · direct Emax (saturable) effect | — | Pacher P et al., Serotonin reuptake inhibitor, fluoxetin…, British journal of pharmaco… (1999) | [10.1038/sj.bjp.0702571](https://doi.org/10.1038/sj.bjp.0702571) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span> | [Wojtovich_2010_mK_ATP](drugs/drug_r_fluoxetine/pd_Wojtovich_2010_mK_ATP.md) | mK(ATP) channel activity (Tl+ flux) ← r_fluoxetine · direct Emax (saturable) effect | — | Wojtovich AP et al., A novel mitochondrial K(ATP) channel as…, Circulation research (2010) | [10.1161/CIRCRESAHA.109.215400](https://doi.org/10.1161/CIRCRESAHA.109.215400) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 13:38 | 17:51 | 3/0/0 | 9/0/0 | 0/0/0 | 992,120/99,666 | einfracz / qwen4.0-35b | 25 | 22/3 | 25/0 | 0 |

## Coverage

- **PubMed hits:** 764 matched, 137 returned
- **screened:** 26  ·  **relevant:** 2
- **records:** 3  ·  extracted 1  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Panchaud_2011.pdf` | Panchaud A et al., Prediction of infant drug exposure thro…, Clinical pharmacology and t… (2011) | popPK | 7 | [10.1038/clpt.2011.23](https://doi.org/10.1038/clpt.2011.23) | [21525869](https://pubmed.ncbi.nlm.nih.gov/21525869) | The paper is a population PK modeling study of fluoxetine, but no numeric PK parameter values (CL, V, Q, ka) are present in the provided evidence; they likely reside in tables or figures not included here. |
| `Wilens_2002.pdf` | Wilens TE et al., Fluoxetine pharmacokinetics in pediatri…, Journal of clinical psychop… (2002) | popPK | 7 | [10.1097/00004714-200212000-00006](https://doi.org/10.1097/00004714-200212000-00006) | [12454556](https://pubmed.ncbi.nlm.nih.gov/12454556) | Population PK study of fluoxetine in pediatric patients with covariate model, but no numeric parameter values (CL, V, Q) are present in the provided evidence — only mean concentrations and qualitative model descriptions. |
| `Shoaib_2025.pdf` | Shoaib M et al., Synthesis and optimization of fluoxetin…, Daru : journal of Faculty o… (2025) | popPK | 6 | [10.1007/s40199-025-00561-2](https://doi.org/10.1007/s40199-025-00561-2) | [40461892](https://pubmed.ncbi.nlm.nih.gov/40461892) | Non-compartmental PK parameters (Cmax, Tmax, t1/2, Vd, elimination rate) for fluoxetine NPs are reported in Sprague-Dawley rats, but only a few values are given in the abstract and the full PK table is not included in the evidence. |
| `Tanoshima_2014.pdf` | Tanoshima R et al., Population PK modelling and simulation…, British journal of clinical… (2014) | popPK | 5 | [10.1111/bcp.12409](https://doi.org/10.1111/bcp.12409) | [24773313](https://pubmed.ncbi.nlm.nih.gov/24773313) | A population PK model of fluoxetine and norfluoxetine in breast milk is described, but no numeric PK parameter values (CL, V, Q, ka) are present in the provided evidence; they likely reside in tables/figures not included. |

<sub>queue written 2026-12-16 13:34 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdallah_2020 | irrelevant | 0 | 0 | This is a clinical efficacy trial of metformin as adjunctive therapy with fluoxetine for major depressive disorder; fluoxetine is merely the background antidepressant, and no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for fluoxetine or any other drug. |
| popPK | Abdel-Razaq_2007 | irrelevant | 0 | 0 | This is an in vitro study on gene transcription mechanisms of antidepressants (including norfluoxetine) in CHO cells; no pharmacokinetic parameters are reported. |
| popPK | Apparsundaram_2008 | irrelevant | 0 | 0 | This is an in-vitro radioligand binding study of SERT inhibitors; fluoxetine is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Arnedt_2016 | irrelevant | 0 | 0 | This is a clinical trial on sleep duration and antidepressant treatment response; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for fluoxetine. |
| popPK | Backhaus_2011 | irrelevant | 0 | 0 | This is an ecotoxicology study on marine periphyton communities; fluoxetine is one of five test chemicals assessed for toxicity (EC50), not studied for pharmacokinetic parameters. |
| popPK | Balant_1996 | irrelevant | 1 | 0 | This is a review/discussion paper about drug metabolism as a confounding factor in PK/PD; no quantitative PK parameters for fluoxetine are reported. |
| popPK | Bauer_2019 | irrelevant | 0 | 0 | This is an in vitro antiviral/virology study examining fluoxetine's inhibition of enterovirus replication via binding to viral protein 2C; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for r-fluoxetine or any drug. |
| popPK | Beiras_2021 | irrelevant | 0 | 0 | This is an ecotoxicology study on aquatic organisms (sea urchin and copepod), not a pharmacokinetic study; fluoxetine is tested only as an environmental pollutant with no PK parameters reported. |
| popPK | Berger_1992 | irrelevant | 0 | 0 | This is an in vitro mechanistic study of serotonin release; fluoxetine is used only as a comparator uptake blocker, with no pharmacokinetic parameters reported. |
| popPK | Birkett_1995 | irrelevant | 0 | 0 | This paper models market uptake/utilisation of drugs (defined daily doses per population), not pharmacokinetic disposition parameters; fluoxetine is only one of five drugs studied for market adoption trends. |
| popPK | Bliziotes_2006 | irrelevant | 0 | 0 | This is an in vitro study of serotonin transporter/receptor expression in osteocytic cells; fluoxetine is used only as a pharmacological tool compound to block 5-HTT, with no pharmacokinetic parameters reported. |
| popPK | Blumenthal_2014 | irrelevant | 0 | 0 | This is an electronic health records study on weight gain associated with antidepressants, not a pharmacokinetic study; no PK parameters are reported. |
| popPK | Bondar_2020 | irrelevant | 0 | 0 | This is a clinical efficacy/symptom cluster analysis from a depression treatment trial; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for fluoxetine. |
| popPK | Boswell_2023 | irrelevant | 0 | 0 | This is a clinical psychology/psychiatry study on impulsivity and binge-eating disorder treatment outcomes; fluoxetine is merely a treatment modality with no pharmacokinetic parameters reported. |
| popPK | Burda-Malarz_2014 | irrelevant | 0 | 0 | This is a behavioral pharmacology study assessing antidepressant, anxiolytic, and memory effects; no pharmacokinetic or disposition parameters for fluoxetine are reported. |
| popPK | Cappi_2026 | irrelevant | 0 | 0 | This is a cytokine biomarker study in OCD patients treated with fluoxetine; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for fluoxetine or any analyte. |
| popPK | Chen_2005 | irrelevant | 0 | 0 | This is an in vitro molecular pharmacology study of citalopram binding to SERT; fluoxetine is only mentioned as having no significant effect, and no pharmacokinetic parameters are reported. |
| popPK | Choi_2001 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study of fluoxetine/norfluoxetine effects on Kv3.1 potassium channels, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Dailey_1998 | irrelevant | 0 | 0 | This is a neuropharmacology study on carbamazepine-induced serotonin release in rat hippocampus; fluoxetine is only mentioned as a serotonin transporter blocker at 1 µM, with no pharmacokinetic parameters reported. |
| popPK | Davidson_2004 | irrelevant | 0 | 0 | This is a clinical efficacy trial of fluoxetine for social phobia with no pharmacokinetic or disposition parameters reported. |
| popPK | Di_2014 | irrelevant | 0 | 0 | This is an ecotoxicity study on Pacific oysters reporting EC50 values for antidepressants, not a pharmacokinetic study with disposition parameters for fluoxetine. |
| popPK | Fernández_2013 | irrelevant | 0 | 0 | This is an ecotoxicology study on a rainbow trout cell line examining cytotoxicity of PPCP mixtures; no pharmacokinetic parameters for fluoxetine are reported. |
| popPK | Fleishaker_2000 | irrelevant | 0 | 0 | The paper is about reboxetine pharmacokinetics; fluoxetine is only mentioned as a co-administered drug with no interaction, and no PK parameters for fluoxetine are reported. |
| popPK | Frizelle_2000 | irrelevant | 0 | 0 | This is an in vitro electrophysiology study of synaptic transmission in rat dentate gyrus; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for fluoxetine. |
| popPK | Giannaccini_2007 | irrelevant | 0 | 0 | This is an in vitro/in vivo receptor binding study of MDMA on 5-HT(1A) receptors; fluoxetine is mentioned only as a comparator SSRI with no pharmacokinetic parameters reported. |
| popPK | Gobbi_1992 | irrelevant | 0 | 0 | This is an in-vitro synaptosome study of serotonin release, not a pharmacokinetic study; no disposition parameters (CL, V, Q, ka, half-life) are reported for fluoxetine. |
| popPK | Grilo_2012 | irrelevant | 0 | 0 | This is a clinical efficacy trial of fluoxetine for binge eating disorder with no pharmacokinetic parameters reported. |
| popPK | Hai_2016 | irrelevant | 1 | 0 | This is a molecular fMRI study of serotonin transport in the brain; fluoxetine is used as a pharmacological probe to demonstrate the imaging technique, with no quantitative PK parameters (CL, V, Q, ka) reported for fluoxetine. |
| popPK | Halcrow_2024 | irrelevant | 0 | 0 | This is an in-vitro mechanistic/cytotoxicity study of weak-base drugs including fluoxetine; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Harsing_2006 | irrelevant | 0 | 0 | This is a neuropharmacology study of serotonin release in rat raphe nuclei; fluoxetine is mentioned only as an SSRI probe, with no pharmacokinetic parameters reported. |
| popPK | Hilgendorf_2025 | irrelevant | 0 | 0 | This is an ecotoxicology study on the oligchaete worm Lumbriculus variegatus examining behavioral avoidance to fluoxetine in sediment; no pharmacokinetic parameters are reported. |
| popPK | Horrillo_2019 | irrelevant | 0 | 0 | This is a neuropharmacology study on α2-adrenoceptor sensitivity and noradrenaline release; fluoxetine is used as a treatment tool, and no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Hrdina_1988 | irrelevant | 0 | 0 | This is a receptor binding study measuring IC50/Ki values for [3H]imipramine binding displacement, not a pharmacokinetic study reporting disposition parameters (CL, V, Q, ka) for fluoxetine. |
| popPK | Johnson_2005 | irrelevant | 0 | 0 | This is an environmental fate/ecotoxicology study of SSRIs in microcosms and surface waters, not a pharmacokinetic study in any organism; no PK disposition parameters (CL, V, Q, ka) are reported. |
| popPK | Jung_2022 | irrelevant | 0 | 0 | Fluoxetine is only used as a positive control/reference compound in a transporter uptake assay for novel tianeptine derivatives; no pharmacokinetic parameters for fluoxetine are reported. |
| popPK | Järvinen_2024 | irrelevant | 0 | 0 | This is an in vitro cytotoxicity study of pharmaceuticals (including fluoxetine) on rainbow trout hepatocyte spheroids; no pharmacokinetic parameters (CL, V, Q, ka, half-life with volume) are reported. |
| popPK | Kecskeméti_2005 | irrelevant | 0 | 0 | This is a pharmacodynamic study on anticonvulsant and Ca2+ channel blocking effects of fluoxetine/norfluoxetine in mice and rat neurons; no pharmacokinetic disposition parameters are reported. |
| popPK | Khemiri_2026 | irrelevant | 0 | 0 | This is a medicinal chemistry/SAR study of fluoxetine analogues as antiviral agents against enteroviruses; no pharmacokinetic or disposition parameters for fluoxetine are reported. |
| popPK | LLoyd_2025 | irrelevant | 0 | 0 | This is a clinical efficacy trial (relapse prevention in anorexia nervosa) reporting no pharmacokinetic parameters such as clearance, volume, or compartmental model for fluoxetine. |
| popPK | Landry_2005 | irrelevant | 0 | 0 | This is a neuropharmacology/pharmacodynamics study examining 5-HT2A receptor-mediated neuroendocrine responses, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Lasher_1991 | irrelevant | 3 | 1 | Fluoxetine is studied only as a co-administered drug to assess interaction with alprazolam; no quantitative PK parameters (CL, V, etc.) for fluoxetine are reported in the provided evidence. |
| popPK | Leonard_2008 | irrelevant | 0 | 0 | This paper studies neuropeptide S pharmacology in mice; fluoxetine is only mentioned once as a comparator in a tail suspension test, with no PK parameters reported. |
| popPK | Li_2021 | irrelevant | 0 | 0 | Fluoxetine is only used as a comparator/probe against SERT activity in a pharmacological assay; no PK parameters are reported. |
| popPK | Li_2022 | irrelevant | 0 | 0 | Fluoxetine is used only as a positive control/comparator in a forced swimming test for novel paeoveitol derivatives; no pharmacokinetic parameters for fluoxetine are reported. |
| popPK | Lima_1994 | irrelevant | 0 | 0 | This is a receptor binding/uptake study of serotonin transporters in goldfish retina; fluoxetine is only mentioned as a comparator inhibitor, not as the study drug with PK parameters. |
| popPK | Machado_2019 | irrelevant | 0 | 0 | This is a behavioral neuroscience study in rats examining fluoxetine's effect on anxiety-like behavior; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Magalhães_2020 | irrelevant | 2 | 0 | This is a study protocol/characterization paper describing the study population; no quantitative PK parameters (CL, V, Q, ka) for fluoxetine are reported in the provided evidence. |
| popPK | Magyar_2004 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study of norfluoxetine's effects on cardiac ion currents in canine cardiomyocytes, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Meyerson_1987 | irrelevant | 0 | 0 | This is an in vitro binding/uptake study on human platelets examining allosteric interactions between imipramine binding and serotonin transporter; fluoxetine is only mentioned as a comparator uptake blocker, with no pharmacokinetic disposition parameters reported. |
| popPK | Mikocka-Walus_2017 | irrelevant | 0 | 0 | This is a clinical efficacy trial of fluoxetine for Crohn's disease remission; no pharmacokinetic or disposition parameters are reported. |
| popPK | Milosavljević_2019 | irrelevant | 0 | 0 | This is an in vitro pharmacology study on fallopian tube motility; fluoxetine is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Minguez_2014 | irrelevant | 0 | 0 | This is an ecotoxicology study reporting acute toxicity (EC50) values for antidepressants in Daphnia magna and abalone hemocytes; no pharmacokinetic parameters (CL, V, Q, ka, half-life) for fluoxetine are reported. |
| popPK | Miroglio_2025 | irrelevant | 0 | 0 | This is an ecotoxicology study on sea urchin development; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for fluoxetine. |
| popPK | Mohamed_2024 | irrelevant | 0 | 0 | This is an in-vitro/ex-vivo electrophysiology study of fluoxetine's ion channel blocking effects in gerbil vestibular tissue; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Ni_2004 | irrelevant | 0 | 0 | This is a physiology/pharmacology study of serotonin transporter function in arterial smooth muscle; fluoxetine is used only as a 5-HTT inhibitor tool compound, with no pharmacokinetic parameters reported. |
| popPK | Ni_2005 | irrelevant | 0 | 0 | Fluoxetine is used only as a pharmacological tool (5-HTT inhibitor) in an isolated tissue pharmacology study; no PK parameters are reported. |
| popPK | Nowakowska_1996 | irrelevant | 0 | 0 | This is a pharmacodynamic/behavioral study of fluoxetine's anxiolytic and memory-improving effects in rats, with no pharmacokinetic parameters reported. |
| popPK | Nowakowska_2000 | irrelevant | 0 | 0 | This is a behavioral pharmacology study in rats examining the effects of fluoxetine and tianeptine on behavior; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Pacher_1999 | irrelevant | 0 | 0 | This is an isolated tissue/vascular pharmacology study examining fluoxetine's vasodilatory effects on rat arterioles, with no pharmacokinetic disposition parameters reported. |
| popPK | Pacher_2000 | irrelevant | 0 | 0 | This is an electrophysiology/pharmacology study examining cardiac ion channel effects of fluoxetine, not a pharmacokinetic study; no disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Panchaud_2011 | relevant | 7 | 2 | The paper is a population PK modeling study of fluoxetine, but no numeric PK parameter values (CL, V, Q, ka) are present in the provided evidence; they likely reside in tables or figures not included here. |
| popPK | Petkova_2009 | irrelevant | 1 | 0 | This paper addresses placebo effect modeling in a fluoxetine clinical trial, not pharmacokinetic parameters; no PK values (CL, V, Q, ka) are reported. |
| popPK | Planer_2014 | irrelevant | 0 | 0 | Fluoxetine is merely one of many drugs screened for anti-T. cruzi activity in vitro; no pharmacokinetic parameters are reported for it. |
| popPK | Puzhko_2021 | irrelevant | 0 | 0 | This is a prescribing patterns study using electronic medical records; no pharmacokinetic parameters for fluoxetine are reported. |
| popPK | Ramírez-Morales_2022 | irrelevant | 0 | 0 | This is an ecotoxicology study on Lemna minor reporting EC50 toxicity values, not pharmacokinetic disposition parameters for fluoxetine. |
| popPK | Ratajczak_2019 | irrelevant | 0 | 0 | This is a behavioral pharmacology study assessing antidepressant and anxiolytic efficacy in rats; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for fluoxetine or any drug. |
| popPK | Sette_1983 | irrelevant | 0 | 0 | This is an in vitro receptor binding study using [3H]imipramine in rat brain cortex; fluoxetine is merely one of several serotonin uptake inhibitors tested as a binding competitor, with no pharmacokinetic disposition parameters reported. |
| popPK | Subhan_2000 | irrelevant | 0 | 0 | This is a behavioral pharmacology study (conditioned place preference) with no pharmacokinetic parameters reported for fluoxetine. |
| popPK | Sung_2008 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study of fluoxetine's channel-blocking effects on Kv3.1 channels, not a pharmacokinetic study; no disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Tang_2001 | irrelevant | 0 | 0 | This is an in vitro mechanistic study of fluoxetine's effect on Ca2+ signaling in MDCK cells, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Tanoshima_2014 | relevant | 5 | 2 | A population PK model of fluoxetine and norfluoxetine in breast milk is described, but no numeric PK parameter values (CL, V, Q, ka) are present in the provided evidence; they likely reside in tables/figures not included. |
| popPK | Tarpey_2010 | irrelevant | 0 | 0 | This is a statistical methodology paper about optimal partitioning for linear mixed effects models applied to a depression clinical trial; fluoxetine is not studied pharmacokinetically and no PK parameters are reported. |
| popPK | Tohen_2003 | irrelevant | 0 | 0 | This is a clinical efficacy trial of olanzapine and olanzapine-fluoxetine combination for bipolar depression; no pharmacokinetic parameters for fluoxetine are reported. |
| popPK | Trim_2001 | irrelevant | 0 | 0 | Fluoxetine is only mentioned as a 5-HT uptake blocker tool compound in an in vitro study of nematode 5-HT receptors; no pharmacokinetic parameters for fluoxetine are reported. |
| popPK | Vlase_2006 | irrelevant | 1 | 0 | Fluoxetine is only a co-administered perpetrator drug; all quantitative PK parameters reported are for metoclopramide, not fluoxetine. |
| popPK | Vodovozov_2026 | irrelevant | 0 | 0 | This is an EEG functional connectivity study examining antidepressant treatment response in adolescents; no pharmacokinetic parameters for fluoxetine are reported. |
| popPK | Waldron_2019 | irrelevant | 0 | 0 | This is a clinical trial of psychotherapy and fluoxetine for adolescent depression; no pharmacokinetic parameters are reported. |
| popPK | Wang_2010 | irrelevant | 0 | 0 | Fluoxetine is used only as an antidepressant treatment to reverse stress-induced behaviors; no pharmacokinetic parameters are reported. |
| popPK | Weihs_2018 | irrelevant | 0 | 0 | This is a clinical efficacy/safety trial of desvenlafaxine in pediatric MDD; fluoxetine serves only as an active reference comparator, and no pharmacokinetic parameters for fluoxetine are reported (PK results are stated to be published separately). |
| popPK | Wilens_2002 | relevant | 7 | 2 | Population PK study of fluoxetine in pediatric patients with covariate model, but no numeric parameter values (CL, V, Q) are present in the provided evidence — only mean concentrations and qualitative model descriptions. |
| popPK | Williamson_2006 | irrelevant | 0 | 0 | This is a clinical efficacy study of olanzapine-fluoxetine combination for bipolar depression; no pharmacokinetic parameters are reported. |
| popPK | Wojtovich_2010 | irrelevant | 0 | 0 | This is an in vitro study of mitochondrial K(ATP) channels where fluoxetine is used as a pharmacological tool/probe (IC50 for channel inhibition), not a pharmacokinetic study reporting disposition parameters. |
| popPK | Wong_1994 | irrelevant | 0 | 0 | Fluoxetine is only mentioned as a comparator BzR ligand in a receptor uncoupling study; no pharmacokinetic parameters for fluoxetine are reported. |
| popPK | Wu_2024 | irrelevant | 0 | 0 | This is an in-vitro microbiology study on fluoxetine-induced multidrug resistance in E. coli; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) for fluoxetine are reported. |
| popPK | Wölfel_1992 | irrelevant | 0 | 0 | Fluoxetine is only mentioned as one of many 5-HT uptake inhibitors tested in a platelet transporter study; no pharmacokinetic parameters are reported. |
| popPK | Xia_2003 | irrelevant | 0 | 0 | This paper studies electrophysiological effects of ethanol on cultured neuronal networks; fluoxetine is only co-administered to test additive effects, with no pharmacokinetic parameters reported. |
| popPK | Xiang_2026 | irrelevant | 0 | 0 | This is a clinical efficacy/tolerability meta-analysis of antidepressants in pediatric MDD; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for fluoxetine. |
| popPK | Xiao_2019 | irrelevant | 0 | 0 | Fluoxetine is only mentioned as a co-administered sub-effective dose in a behavioral pharmacology study of acacetin; no PK parameters for fluoxetine are reported. |
| popPK | Xie_2023 | irrelevant | 0 | 0 | This is an ecotoxicology study on fluoxetine's effects on microalgae and its environmental removal; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Yamindago_2021 | irrelevant | 0 | 0 | This is an ecotoxicology study reporting LC50/EC50 values for fluoxetine in aquatic organisms, not a pharmacokinetic study with disposition parameters. |
| popPK | Yang_2022 | irrelevant | 4 | 1 | Fluoxetine is studied for herb-drug interaction but no quantitative PK parameter values (AUC, Cmax, t1/2, CL, Vd) are reported in the provided evidence; only qualitative statements about significant differences are given. |
| popPK | Zhai_1999 | irrelevant | 0 | 0 | Fluoxetine is only mentioned as a 5-HT uptake inhibitor in an electrophysiology study of 5-HT3 receptors in guinea pig neurons; no pharmacokinetic parameters are reported. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | Fluoxetine is used only as a positive comparator drug in a study of a Chinese herbal decoction; no pharmacokinetic parameters for fluoxetine are reported. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The study builds a population PK model for aripiprazole; fluoxetine is only a co-administered CYP2D6 inhibitor covariate, not the subject drug, and no PK parameters for fluoxetine are reported. |
| popPK | Zimniak_2021 | irrelevant | 0 | 0 | This is an in-vitro antiviral study of fluoxetine's effect on SARS-CoV-2 replication; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | de_2003 | irrelevant | 2 | 1 | Fluoxetine is a co-administered victim drug in a drug-interaction study focused on nevirapine PK; no quantitative PK parameters (CL, V, etc.) for fluoxetine are reported, only dose-normalized concentration comparisons. |
| popPK | van_2024 | irrelevant | 3 | 5 | This is an ecotoxicological toxicokinetic study in C. elegans (nematode), not a population-PK or clinical/standard preclinical PK study; rate constants (k1, k2, kt) and BCFs are reported but these are bioconcentration/uptake parameters in a worm, not standard disposition parameters (CL, V, Q) for a pharmacological context. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Br_fluoxetine%5D&amp;body=Drug%3A%20r_fluoxetine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_r_fluoxetine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-16 13:34 UTC</sub>
