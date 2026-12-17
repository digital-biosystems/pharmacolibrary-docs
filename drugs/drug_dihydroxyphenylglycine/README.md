<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dihydroxyphenylglycine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;pd_Reid_1999_4AP_evoked_3H_glutamate_release&quot;,&quot;label&quot;:&quot;Reid_1999 \u00b7 4AP-evoked [3H]glutamate release&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_dihydroxyphenylglycine/pd_Reid_1999_4AP_evoked_3H_glutamate_release.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Dihydroxyphenylglycine

- **generic name:** Dihydroxyphenylglycine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04228](https://go.drugbank.com/drugs/DB04228) · **PubChem:** [CID 443586](https://pubchem.ncbi.nlm.nih.gov/compound/443586)
- **molar mass:** 183.1614 g/mol (C8H9NO4) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Dihydroxyphenylglycine">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| dihydroxyphenylglycine (DHPG) | parent | 183.161 | C8H9NO4 | DrugBank | [443586](https://pubchem.ncbi.nlm.nih.gov/compound/443586) | Fletcher_1986 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Fletcher_1986_reference](drugs/drug_dihydroxyphenylglycine/Dihydroxyphenylglycine_Fletcher1986_reference.md) | held back | 1-compartment, IV | 4 | Fletcher C et al., Human pharmacokinetics of the antiviral…, Clinical pharmacology and t… (1986) | [10.1038/clpt.1986.177](https://doi.org/10.1038/clpt.1986.177) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Reid_1999_4AP_evoked_3H_glutamate_release](drugs/drug_dihydroxyphenylglycine/pd_Reid_1999_4AP_evoked_3H_glutamate_release.md) | 4AP-evoked [3H]glutamate release ← DHPG · direct Emax (saturable) effect | ▶ model + simulator | Reid ME et al., Group I mGlu receptors potentiate synap…, Neuropharmacology (1999) | [10.1016/s0028-3908(98)00217-2](https://doi.org/10.1016/s0028-3908(98)00217-2) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 14:01 | 13:18 | 1/0/0 | 1/0/0 | 0/0/0 | 505,225/29,614 | einfracz / qwen3.8-27b | 4 | 2/2 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 11356 matched, 165 returned
- **screened:** 7  ·  **relevant:** 3
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_23 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fletcher_1986.pdf` | Fletcher C et al., Human pharmacokinetics of the antiviral…, Clinical pharmacology and t… (1986) | popPK | 10 | [10.1038/clpt.1986.177](https://doi.org/10.1038/clpt.1986.177) | [3017630](https://pubmed.ncbi.nlm.nih.gov/3017630) | The paper reports quantitative pharmacokinetic parameters (clearance, volume, half-life) for DHPG in humans. |
| `Jacqz-Aigrain_1992.pdf` | Jacqz-Aigrain E et al., Pharmacokinetics of ganciclovir in rena…, Pediatric nephrology (Berli… (1992) | popPK | 10 | [10.1007/BF00866315](https://doi.org/10.1007/BF00866315) | [1315149](https://pubmed.ncbi.nlm.nih.gov/1315149) | The paper reports quantitative pharmacokinetic parameters (clearance and half-life) for ganciclovir (DHPG) in children. |
| `Rondeau_1991.pdf` | Rondeau E et al., [Treatment of cytomegalovirus infection…, Presse medicale (Paris, Fra… (1991) | popPK | 10 |  | [1662377](https://pubmed.ncbi.nlm.nih.gov/1662377) | The paper reports quantitative pharmacokinetic parameters (half-life, clearance, volume of distribution) for DHPG (ganciclovir) in the abstract. |
| `Csajka_2005.pdf` | Csajka C et al., Mechanistic pharmacokinetic and pharmac…, The Journal of pharmacology… (2005) | pd | 5 | [10.1124/jpet.104.080457](https://doi.org/10.1124/jpet.104.080457) | [15671203](https://www.ncbi.nlm.nih.gov/pubmed/15671203) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Holford_1994.pdf` | Holford NH et al., Monoamine oxidase-A: pharmacodynamics i…, British journal of clinical… (1994) | pd | 5 | [10.1111/j.1365-2125.1994.tb05710.x](https://doi.org/10.1111/j.1365-2125.1994.tb05710.x) | [7519866](https://www.ncbi.nlm.nih.gov/pubmed/7519866) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Ye_1999.pdf` | Ye ZC et al., Metabotropic glutamate receptor agonist…, Glia (1999) | pd | 5 |  | [9932873](https://www.ncbi.nlm.nih.gov/pubmed/9932873) | metadata signals extractable PD data (EC50) |
| `Albani-Torregrossa_1999.pdf` | Albani-Torregrossa S et al., Antagonist pharmacology of metabotropic…, Molecular pharmacology (1999) | pd | 4 |  | [10101028](https://www.ncbi.nlm.nih.gov/pubmed/10101028) | metadata signals extractable PD data (IC50) |
| `Brown_1995.pdf` | Brown RE et al., Metabotropic glutamate receptor agonist…, Neuroscience letters (1995) | pd | 4 | [10.1016/0304-3940(95)11825-h](https://doi.org/10.1016/0304-3940(95)11825-h) | [7501246](https://www.ncbi.nlm.nih.gov/pubmed/7501246) | metadata signals extractable PD data (EC50) |
| `Cartmell_1998.pdf` | Cartmell J et al., Effect of metabotropic glutamate recept…, Brain research (1998) | pd | 4 | [10.1016/s0006-8993(98)00094-8](https://doi.org/10.1016/s0006-8993(98)00094-8) | [9593890](https://www.ncbi.nlm.nih.gov/pubmed/9593890) | metadata signals extractable PD data (EC50) |
| `Fazal_2003.pdf` | Fazal A et al., Characterisation of the actions of grou…, Journal of neurochemistry (2003) | pd | 4 | [10.1046/j.1471-4159.2003.01932.x](https://doi.org/10.1046/j.1471-4159.2003.01932.x) | [12950444](https://www.ncbi.nlm.nih.gov/pubmed/12950444) | metadata signals extractable PD data (EC50) |
| `Ito_1992.pdf` | Ito I et al., 3,5-Dihydroxyphenyl-glycine: a potent a…, Neuroreport (1992) | pd | 4 |  | [1362358](https://www.ncbi.nlm.nih.gov/pubmed/1362358) | metadata signals extractable PD data (EC50) |
| `Johnson_2001.pdf` | Johnson MP et al., Changes in rat serum corticosterone aft…, Journal of neuroendocrinolo… (2001) | pd | 4 | [10.1046/j.1365-2826.2001.00678.x](https://doi.org/10.1046/j.1365-2826.2001.00678.x) | [11489083](https://www.ncbi.nlm.nih.gov/pubmed/11489083) | metadata signals extractable PD data (EC50) |
| `Llansola_1998.pdf` | Llansola M et al., Carnitine inhibits hydrolysis of inosit…, Neurochemical research (1998) | pd | 4 | [10.1023/a:1020928020469](https://doi.org/10.1023/a:1020928020469) | [9821158](https://www.ncbi.nlm.nih.gov/pubmed/9821158) | metadata signals extractable PD data (EC50) |
| `Mistry_1998.pdf` | Mistry R et al., Regulation of phosphoinositide turnover…, British journal of pharmaco… (1998) | pd | 4 | [10.1038/sj.bjp.0701626](https://doi.org/10.1038/sj.bjp.0701626) | [9504400](https://www.ncbi.nlm.nih.gov/pubmed/9504400) | metadata signals extractable PD data (EC50) |
| `OBrien_2003.pdf` | O'Brien JA et al., A family of highly selective allosteric…, Molecular pharmacology (2003) | pd | 4 | [10.1124/mol.64.3.731](https://doi.org/10.1124/mol.64.3.731) | [12920211](https://www.ncbi.nlm.nih.gov/pubmed/12920211) | metadata signals extractable PD data (EC50) |
| `Odagaki_2000.pdf` | Odagaki Y et al., Stimulation of high-affinity GTPase act…, Japanese journal of pharmac… (2000) | pd | 4 | [10.1254/jjp.84.399](https://doi.org/10.1254/jjp.84.399) | [11202611](https://www.ncbi.nlm.nih.gov/pubmed/11202611) | metadata signals extractable PD data (EC50) |
| `Saugstad_1997.pdf` | Saugstad JA et al., Cloning and expression of rat metabotro…, Molecular pharmacology (1997) | pd | 4 | [10.1124/mol.51.1.119](https://doi.org/10.1124/mol.51.1.119) | [9016353](https://www.ncbi.nlm.nih.gov/pubmed/9016353) | metadata signals extractable PD data (EC50) |
| `Schoepp_1998.pdf` | Schoepp DD et al., Potent, stereoselective, and brain regi…, Naunyn-Schmiedeberg's archi… (1998) | pd | 4 | [10.1007/pl00005240](https://doi.org/10.1007/pl00005240) | [9750002](https://www.ncbi.nlm.nih.gov/pubmed/9750002) | metadata signals extractable PD data (EC50) |
| `Toms_1997.pdf` | Toms NJ et al., Inhibition of AMPA receptor-stimulated…, Neuropharmacology (1997) | pd | 4 | [10.1016/s0028-3908(97)00012-9](https://doi.org/10.1016/s0028-3908(97)00012-9) | [9175612](https://www.ncbi.nlm.nih.gov/pubmed/9175612) | metadata signals extractable PD data (IC50) |
| `Toms_1999.pdf` | Toms NJ et al., Group 1 mGlu receptors elevate [Ca2+]i…, Neuropharmacology (1999) | pd | 4 | [10.1016/s0028-3908(99)00090-8](https://doi.org/10.1016/s0028-3908(99)00090-8) | [10530813](https://www.ncbi.nlm.nih.gov/pubmed/10530813) | metadata signals extractable PD data (EC50) |
| `Vetter_1999.pdf` | Vetter P et al., Regulation of synaptic transmission in…, Neuropharmacology (1999) | pd | 4 | [10.1016/s0028-3908(99)00003-9](https://doi.org/10.1016/s0028-3908(99)00003-9) | [10465684](https://www.ncbi.nlm.nih.gov/pubmed/10465684) | metadata signals extractable PD data (EC50) |
| `Wigmore_1998.pdf` | Wigmore MA et al., Metabotropic glutamate receptors depres…, British journal of pharmaco… (1998) | pd | 4 | [10.1038/sj.bjp.0701662](https://doi.org/10.1038/sj.bjp.0701662) | [9517386](https://www.ncbi.nlm.nih.gov/pubmed/9517386) | metadata signals extractable PD data (EC50) |
| `de_1997.pdf` | de Mendonça A et al., Influence of metabotropic glutamate rec…, British journal of pharmaco… (1997) | pd | 4 | [10.1038/sj.bjp.0701291](https://doi.org/10.1038/sj.bjp.0701291) | [9283686](https://www.ncbi.nlm.nih.gov/pubmed/9283686) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-15 13:59 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bedard_1999 | irrelevant | 0 | 0 | The paper describes an in-vitro antiviral susceptibility assay for HCMV using ganciclovir (DHPG) as a control, containing no pharmacokinetic data. |
| popPK | Brown_1995 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study investigating the effects of metabotropic glutamate receptor agonists on synaptic transmission, not a pharmacokinetic study of dihydroxyphenylglycine. |
| popPK | Bräm_2026 | irrelevant | 0 | 0 | The paper describes a methodological approach for automated pharmacometric modeling using warfarin and generic PK data, with no mention of dihydroxyphenylglycine. |
| popPK | Cartmell_1998 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of receptor signaling mechanisms, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Chappell_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of duloxetine and measures 3,4-dihydroxyphenylglycol (DHPG) as a biomarker, not the pharmacokinetics of dihydroxyphenylglycine. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rivaroxaban, not dihydroxyphenylglycine. |
| PGx | Chiang_2008 | not_relevant | 0 | 0 | The paper describes the industrial production of D-HPG using an evolved enzyme, not the pharmacogenomics of D-HPG as a drug. |
| popPK | Chiocchetti_2006 | irrelevant | 0 | 0 | The paper studies the immunological effects of glutamate and mGlu receptor agonists (including DHPG) on T-cells, not the pharmacokinetics of dihydroxyphenylglycine. |
| PGx | Cho_2014 | not_relevant | 0 | 0 | The paper studies the pharmacology of mutant mGlu1 receptors and the effects of allosteric modulators, but does not report pharmacokinetic or pharmacodynamic parameters of dihydroxyphenylglycine (DHPG) itself. |
| popPK | Clements_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of belantamab mafodotin, not dihydroxyphenylglycine. |
| popPK | Costa_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for lamivudine, not dihydroxyphenylglycine. |
| popPK | Csajka_2005 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of CHF3381, not dihydroxyphenylglycine (which is not even the correct name for the metabolite DHPG mentioned). |
| popPK | Davies_2026 | irrelevant | 0 | 0 | The paper is a narrative review on artificial intelligence tools in pharmaceutical science and does not contain any pharmacokinetic data for dihydroxyphenylglycine. |
| popPK | Desai_1996 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study on receptor desensitization using 3,5-dihydroxyphenylglycine as an agonist, not a pharmacokinetic study of dihydroxyphenylglycine. |
| popPK | Dietrich_2002 | irrelevant | 0 | 0 | The paper is an electrophysiological study of metabotropic glutamate receptors in human hippocampal slices, not a pharmacokinetic study of dihydroxyphenylglycine. |
| popPK | Dingemanse_1996 | irrelevant | 0 | 0 | The paper studies moclobemide and selegiline, and DHPG is measured as a pharmacodynamic biomarker (norepinephrine metabolite), not as the subject drug for PK parameter estimation. |
| popPK | Doherty_2000 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study of a receptor antagonist (LY344545) using DHPG as a tool compound, not a pharmacokinetic study of DHPG. |
| popPK | Du_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of ticagrelor, not dihydroxyphenylglycine. |
| popPK | Eisenhofer_1990 | irrelevant | 0 | 0 | The study focuses on noradrenaline reuptake and release in rabbits, using dihydroxyphenylglycol (DHPG) as a metabolite marker for noradrenaline metabolism, not as the subject drug for PK parameter estimation. |
| popPK | Eisenhofer_1990_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of epinephrine and norepinephrine, with dihydroxyphenylglycol (DHPG) mentioned only as a metabolite of norepinephrine, not as the subject drug dihydroxyphenylglycine. |
| popPK | Eisenhofer_1991 | irrelevant | 0 | 0 | The study investigates dihydroxyphenylglycol (DHPG) as a metabolite of noradrenaline to assess sympathetic activity, not as a dosed drug subject for pharmacokinetic parameter estimation (CL, V, etc.). |
| popPK | Eisenhofer_1994 | irrelevant | 0 | 0 | The paper studies the metabolism of norepinephrine and epinephrine, not dihydroxyphenylglycine (which is a different compound from dihydroxyphenylglycol). |
| popPK | Elman_1999 | irrelevant | 0 | 0 | The paper studies the mechanism of clozapine-induced norepinephrine elevation, and dihydroxyphenylglycine (specifically its metabolite DHPG) is only mentioned as a marker for neuronal metabolism, not as the subject drug for PK parameter estimation. |
| popPK | Elman_2002 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of risperidone and clozapine on norepinephrine levels, and dihydroxyphenylglycol (DHPG) is mentioned only as a metabolite of norepinephrine, not as the subject drug dihydroxyphenylglycine. |
| popPK | Fan_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of atomoxetine, not dihydroxyphenylglycine. |
| popPK | Fazal_2003 | irrelevant | 0 | 0 | no_text gate: only 198 chars of text extracted (&lt; 400) |
| popPK | Forn-Cuní_2026 | irrelevant | 0 | 0 | The paper focuses on bedaquiline and clarithromycin in zebrafish and does not mention dihydroxyphenylglycine. |
| popPK | Garcia-Olivares_2024 | irrelevant | 0 | 0 | The study measures extracellular levels of DHPG (a metabolite of norepinephrine) in the brain via microdialysis to assess the pharmacodynamic effects of viloxazine, rather than reporting population pharmacokinetic parameters (CL, V, etc.) for dihydroxyphenylglycine as a subject drug. |
| popPK | Garty_1989 | irrelevant | 0 | 0 | The study measures dihydroxyphenylglycol (DHPG), a metabolite of norepinephrine, not dihydroxyphenylglycine, and focuses on sympathetic nerve activity rather than PK parameters for the target drug. |
| popPK | Goldstein_2004 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of L-DOPS (dihydroxyphenylserine), not dihydroxyphenylglycine, which is a different chemical entity. |
| popPK | Goursaud_2009 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on astrocyte glutamate handling using dihydroxyphenylglycine as a receptor agonist, not a pharmacokinetic study. |
| popPK | Hanke_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of iclepertin, not dihydroxyphenylglycine. |
| popPK | Herrero_1998 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on glutamate release modulation, not a pharmacokinetic study, and contains no disposition parameters. |
| popPK | Heusser_2019 | irrelevant | 0 | 0 | The paper studies the effect of air pollution on norepinephrine clearance, using dihydroxyphenylglycol (DHPG) as a biomarker, rather than performing pharmacokinetic analysis of dihydroxyphenylglycine as a drug. |
| popPK | Hilli_2009 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rasagiline and escitalopram, using DHPG only as a biomarker for MAO-A activity rather than as the subject drug for PK parameter estimation. |
| popPK | Hoeben_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of Calaspargase Pegol, not dihydroxyphenylglycine. |
| popPK | Hopkins_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dasotraline, not dihydroxyphenylglycine (DHPG is a metabolite of norepinephrine used as a biomarker, not the subject drug). |
| popPK | Howes_1986 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of noradrenaline, and dihydroxyphenylglycine (DHPG) is only mentioned as a metabolite of the radiolabeled tracer, not as the subject drug. |
| popPK | Howes_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of noradrenaline and its metabolite DHPG in the context of dilevalol administration, not the pharmacokinetics of dihydroxyphenylglycine. |
| popPK | Ideno_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lorlatinib, not dihydroxyphenylglycine. |
| popPK | Ito_1992 | irrelevant | 0 | 0 | The paper describes the pharmacological activity of DHPG as a glutamate receptor agonist in oocytes and brain slices, not its pharmacokinetic disposition parameters. |
| popPK | Jia_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for rivaroxaban, not dihydroxyphenylglycine. |
| popPK | Johnson_2001 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of 3,5-dihydroxyphenylglycine on serum corticosterone levels, not the pharmacokinetic disposition parameters of dihydroxyphenylglycine. |
| popPK | Karlsen_2026 | irrelevant | 0 | 0 | The paper describes a simulation framework for benchmarking covariate model building methods and does not report specific pharmacokinetic parameters for dihydroxyphenylglycine. |
| popPK | Keele_2000 | irrelevant | 0 | 0 | The study is an in vitro electrophysiology investigation of metabotropic glutamate receptor function in rat brain slices, not a pharmacokinetic study of dihydroxyphenylglycine. |
| popPK | Kielbasa_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of edivoxetine, not dihydroxyphenylglycine; dihydroxyphenylglycol (DHPG) is mentioned only as a pharmacodynamic biomarker. |
| popPK | Kielbasa_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of edivoxetine and atomoxetine, using 3,4-dihydroxyphenylglycol (DHPG) as a biomarker, not dihydroxyphenylglycine (DHPGly) as the subject drug. |
| popPK | Kinney_2005 | irrelevant | 0 | 0 | The paper studies a different drug (CDPPB) and uses dihydroxyphenylglycine only as a reference agonist in in vitro binding/functional assays, not as the subject of a pharmacokinetic study. |
| popPK | Klein_1997 | irrelevant | 0 | 0 | The study is a pharmacological investigation of metabotropic glutamate receptors in rat hippocampal slices, not a pharmacokinetic study of dihydroxyphenylglycine. |
| popPK | Kvetnansky_1994 | irrelevant | 0 | 0 | The paper discusses dihydroxyphenylglycol (DHPG) as a catecholamine metabolite in a neuroendocrine study, not dihydroxyphenylglycine (a xanthine oxidase inhibitor) as a subject drug for PK modeling. |
| popPK | Kvetnanský_1996 | irrelevant | 0 | 0 | The paper studies the sympathoadrenal system and catecholamine metabolism, where dihydroxyphenylglycine is not the subject drug (likely a confusion with dihydroxyphenylglycol or DOPA). |
| popPK | Kwack_2026 | irrelevant | 0 | 0 | The study focuses on warfarin, theophylline, and tobramycin, not dihydroxyphenylglycine. |
| popPK | Laine_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of selegiline and citalopram; dihydroxyphenylglycine is not the subject drug (3,4-dihydroxyphenylglycol is a different compound). |
| popPK | Li_1983 | irrelevant | 0 | 0 | The study measures the metabolic clearance of norepinephrine (NE) via the formation of its metabolite 3,4-dihydroxyphenylethyleneglycol (DHPG), not the pharmacokinetics of the drug dihydroxyphenylglycine. |
| popPK | Li_1984 | irrelevant | 0 | 0 | The study investigates the metabolism of norepinephrine metabolites (DHPG/MHPG) in mouse brain, not the pharmacokinetics of the drug dihydroxyphenylglycine. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper studies PF-06804103, not dihydroxyphenylglycine. |
| popPK | Lim_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of osimertinib, not dihydroxyphenylglycine. |
| popPK | Llansola_1998 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on carnitine's effect on inositol phospholipid hydrolysis, using DHPG as a receptor agonist, and contains no pharmacokinetic parameters for dihydroxyphenylglycine. |
| popPK | Lo_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ampreloxetine, not dihydroxyphenylglycine (DHPG is mentioned only as a biomarker/metabolite of norepinephrine). |
| popPK | Macgilchrist_1991 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of noradrenaline, and dihydroxyphenylglycol (DHPG) is mentioned only as a metabolite of noradrenaline, not as the subject drug dihydroxyphenylglycine. |
| popPK | Marcaggi_2009 | irrelevant | 0 | 0 | The paper investigates the kinetics of metabotropic glutamate receptor 1 (mGluR1) activation using fluorescence resonance energy transfer (FRET) in PC12 cells, which is a mechanistic study of receptor dynamics, not a pharmacokinetic study of dihydroxyphenylglycine (DHPG) disposition. |
| popPK | Martin_1997 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study using (RS)-3,5-dihydroxyphenylglycine (DHPG) as a pharmacological tool to probe metabotropic glutamate receptors, not a pharmacokinetic study of DHPG. |
| popPK | McCarty_1997 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of norepinephrine and epinephrine in rats, using dihydroxyphenylglycol (DHPG) only as a metabolite marker for neuronal uptake, not as the subject drug for PK parameter estimation. |
| popPK | Mistry_1998 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of metabotropic glutamate receptor signaling in rat brain slices, not a pharmacokinetic study of dihydroxyphenylglycine. |
| popPK | Neale_2001 | irrelevant | 0 | 0 | The study is an in vitro electrophysiological investigation of receptor pharmacology, not a pharmacokinetic study reporting disposition parameters for dihydroxyphenylglycine. |
| popPK | Nerenberg_1986 | irrelevant | 0 | 0 | The paper describes a radioimmunoassay method for DHPG (an antiviral nucleoside, not dihydroxyphenylglycine) and mentions validation in animals but does not report quantitative PK parameters for dihydroxyphenylglycine. |
| popPK | Nishiyama_1989 | irrelevant | 0 | 0 | The paper is an in-vitro antiviral activity study of carbocyclic oxetanocins, and DHPG (ganciclovir) is used only as a comparator, with no pharmacokinetic parameters reported. |
| popPK | OBrien_2003 | irrelevant | 0 | 0 | The paper describes in vitro pharmacological modulation of mGluR5 receptors and does not report pharmacokinetic parameters for dihydroxyphenylglycine. |
| popPK | OBrien_2004 | irrelevant | 0 | 0 | The paper is a pharmacological study of an allosteric modulator (CPPHA) on mGluR5 receptors, using DHPG as a probe agonist, and contains no pharmacokinetic data. |
| popPK | Odagaki_2000 | irrelevant | 0 | 0 | no_text gate: only 136 chars of text extracted (&lt; 400) |
| popPK | Ooi_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of elafibranor and its metabolite GFT1007, not dihydroxyphenylglycine. |
| popPK | Patat_1996 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of befloxatone, using dihydroxyphenylglycol (DHPG) only as a pharmacodynamic biomarker for MAO inhibition, not as the subject drug for PK parameter estimation. |
| popPK | Raskind_1999 | irrelevant | 0 | 0 | The paper studies dihydroxyphenylglycol (DHPG), a metabolite of norepinephrine, not dihydroxyphenylglycine, and does not report PK parameters for the target drug. |
| popPK | Reid_1999 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of glutamate release using DHPG as a receptor agonist, not a pharmacokinetic study of DHPG disposition. |
| popPK | Robertson_2001 | irrelevant | 0 | 0 | The paper focuses on the genetics of norepinephrine transporter deficiency and uses DHPG as a diagnostic marker for norepinephrine release, not as a subject drug for pharmacokinetic parameter estimation. |
| PGx | Robertson_2001 | not_relevant | 0 | 0 | The paper describes a genetic defect in the norepinephrine transporter affecting endogenous norepinephrine clearance and DHPG response, but does not report pharmacogenomic effects on the PK/PD of dihydroxyphenylglycine as a drug. |
| popPK | Rodriguez-Pérez_2023 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of 3',4'-dihydroxyphenylglycol (an olive oil phenolic) in diabetic rats, not the pharmacokinetics of dihydroxyphenylglycine. |
| popPK | Rosenbrock_2010 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of ADX-47273 and DHPG (a glutamate receptor agonist), not the pharmacokinetics of dihydroxyphenylglycine. |
| popPK | Rosencrans_2026 | irrelevant | 0 | 0 | The paper studies catecholamine resistance in mice and mentions dihydroxyphenylglycol (DHPG) as a metabolite of norepinephrine, not dihydroxyphenylglycine (DHPGly) as a subject drug, and contains no PK parameters. |
| popPK | Rosenzweig_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of befloxatone, using dihydroxyphenylglycol (DHPG) only as a pharmacodynamic marker, not as the subject drug for PK parameter estimation. |
| popPK | Salisbury_2008 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological characterization of a receptor using 3,5-dihydroxyphenylglycine as an agonist, not a pharmacokinetic study of the drug's disposition. |
| popPK | Saugstad_1997 | irrelevant | 0 | 0 | The paper is a pharmacological study of metabotropic glutamate receptor 8, and dihydroxyphenylglycine is mentioned only as a non-agonist ligand, not as a subject drug for PK analysis. |
| popPK | Schoepp_1998 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of a glutamate receptor agonist (LY354740) and does not report pharmacokinetic parameters for dihydroxyphenylglycine. |
| popPK | Serkland_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ocrelizumab, not dihydroxyphenylglycine. |
| popPK | Shigeta_1991 | irrelevant | 0 | 0 | The study is an in-vitro virology assay measuring antiviral efficacy (EC50) of nucleoside analogues, not a pharmacokinetic study of dihydroxyphenylglycine. |
| popPK | Snoeck_1991 | irrelevant | 0 | 0 | The paper describes in-vitro antiviral activity of phosphonylmethoxyalkylpurines and ganciclovir, not the pharmacokinetics of dihydroxyphenylglycine. |
| popPK | Straznicky_2014 | irrelevant | 0 | 0 | The study investigates the effects of pioglitazone on norepinephrine kinetics, using dihydroxyphenylglycol (DHPG) as a tracer for neuronal uptake, not as the subject drug for PK parameter estimation. |
| popPK | Straznicky_2014_2 | irrelevant | 0 | 0 | The study measures norepinephrine (NE) turnover and clearance, not the pharmacokinetics of dihydroxyphenylglycine (which is not the subject drug here; DHPG is a metabolite of NE, not dihydroxyphenylglycine). |
| popPK | Suthahar_2026 | irrelevant | 0 | 0 | The paper is a systematic review of 5-fluorouracil pharmacokinetics, not dihydroxyphenylglycine. |
| popPK | Thomas_2000 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of mGlu5 receptors using (S)-DHPG as an agonist, not a pharmacokinetic study of dihydroxyphenylglycine. |
| popPK | Toms_1997 | irrelevant | 0 | 0 | no_text gate: only 182 chars of text extracted (&lt; 400) |
| popPK | Toms_1999 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of receptor signaling in astrocytes, not a pharmacokinetic study of dihydroxyphenylglycine. |
| popPK | Van_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rizatriptan and moclobemide, not dihydroxyphenylglycine. |
| popPK | Vetter_1999 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of metabotropic glutamate receptors in rat cerebellum slices, not a pharmacokinetic study of dihydroxyphenylglycine. |
| popPK | Viard_2002 | irrelevant | 0 | 0 | The study investigates cardiovascular responses to glutamate receptor agonists in rats and does not report pharmacokinetic parameters for dihydroxyphenylglycine. |
| popPK | Vicente_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for infliximab, not dihydroxyphenylglycine. |
| PGx | Vincent_2000 | not_relevant | 0 | 0 | The paper investigates the neuroprotective mechanisms of mGluR agonists (including DHPG) on neuronal cell death, but does not report any pharmacogenomic effects (gene variants) on the PK or PD parameters of dihydroxyphenylglycine. |
| popPK | Wang_2010 | irrelevant | 0 | 0 | The paper investigates endocannabinoid signaling and synaptic plasticity in mice using DHPG as a pharmacological tool, not as a subject drug for pharmacokinetic analysis. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper discusses a bispecific checkpoint inhibitor antibody, not dihydroxyphenylglycine. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The paper focuses on population pharmacokinetic models for polymyxin B, not dihydroxyphenylglycine. |
| popPK | Wang_2026_3 | irrelevant | 0 | 0 | The paper is a systematic review of voriconazole pharmacokinetics, not dihydroxyphenylglycine. |
| popPK | Wanika_2026 | irrelevant | 0 | 0 | The paper is a methodological study using simulated data to demonstrate a statistical metric (95% CDIRAs) and does not report pharmacokinetic parameters for dihydroxyphenylglycine. |
| popPK | Warsh_1981 | irrelevant | 0 | 0 | The paper describes a method for quantifying norepinephrine metabolites (DHPG/MHPG) in brain tissue and does not report pharmacokinetic parameters (CL, V, etc.) for dihydroxyphenylglycine. |
| popPK | Wigmore_1998 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of metabotropic glutamate receptors, not a pharmacokinetic study, and dihydroxyphenylglycine is used as a receptor agonist rather than the subject of PK analysis. |
| popPK | Wilson-Poe_2013 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology investigation of mGluR-mediated excitation in rat brain slices, not a pharmacokinetic study of dihydroxyphenylglycine. |
| popPK | Wu_2004 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of receptor activation, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper is a systematic review of vancomycin pharmacokinetics, not dihydroxyphenylglycine. |
| popPK | Xu_2026_2 | irrelevant | 0 | 0 | The paper is a review of AI methods for pharmacokinetics focusing on antiepileptic drugs (lacosamide, lamotrigine, oxcarbazepine) and does not report any data for dihydroxyphenylglycine. |
| popPK | Yamamoto_1990 | irrelevant | 0 | 0 | The paper is an antiviral efficacy study comparing OXT-G and DHPG (ganciclovir) in guinea pigs, reporting EC50/IC50 values and virus titers, but it does not report pharmacokinetic parameters (CL, V, t1/2) for dihydroxyphenylglycine. |
| popPK | Yang_2006 | irrelevant | 2 | 5 | The study reports in situ regional absorption parameters (PeA) for ganciclovir (DHPG) in rabbits, which is a mechanistic/absorption study rather than a systemic population-pharmacokinetic study reporting disposition parameters like CL, V, or half-life. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for linezolid, not dihydroxyphenylglycine. |
| popPK | Ye_1999 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on glutamate release in astrocytes where dihydroxyphenylglycine is used as a pharmacological tool, not a PK study. |
| popPK | Yuan_2026 | irrelevant | 0 | 0 | The paper is a review of mycophenolate sodium pharmacokinetics and does not contain data for dihydroxyphenylglycine. |
| popPK | Zheng_2003 | irrelevant | 0 | 0 | The paper is an electrophysiological study of metabotropic glutamate receptors in rat brain slices, not a pharmacokinetic study of dihydroxyphenylglycine. |
| popPK | de_1997 | irrelevant | 0 | 0 | no_text gate: only 138 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdihydroxyphenylglycine%5D&amp;body=Drug%3A%20dihydroxyphenylglycine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dihydroxyphenylglycine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 13:59 UTC</sub>
