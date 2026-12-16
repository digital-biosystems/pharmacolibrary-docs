# Licence of the simulation templates in `assets/fmu/`

Each `<Template>.js` file holds one generic model template compiled to WebAssembly. It is built
from the FMU with the same name in [`models/fmu/`](../../models/fmu/) by
[Bodylight.js-FMU-Compiler](https://github.com/creative-connections/Bodylight.js-FMU-Compiler)
and emscripten. The `<Template>.vr.json` files are maps of variable names to value references.
The Pharmacolibrary pipeline generates them, and they are not compiled code.

## Licence

The `<Template>.js` files are distributed under the **GNU General Public License, version 3**
([`licenses/GPL-3.0.txt`](../../licenses/GPL-3.0.txt)). Two parts compiled into them are
available to us only under GPL-3.0:

- **OpenModelica FMI runtime.** Sixteen runtime files allow only GPL-3.0 or the OSMC Public
  License (OSMC-PL); outside OSMC membership, GPL-3.0 applies to them:
  - GPL-3.0 or OSMC-PL 1.2: `fmi-export/fmu2_model_interface.c/.h`,
    `fmi-export/fmu_read_flags.c/.h`, `util/omc_file.c/.h`.
  - OSMC-PL: `util/context.c/.h`, `util/omc_msvc.h`, `util/ringbuffer.h`,
    `simulation/simulation_omc_assert.c`, and `simulation/solver/` `dassl.h`, `epsilon.h`,
    `external_input.h`, `model_help.h`, `sym_solver_ssc.h`.

  All other runtime files also allow BSD-3-Clause, and are used here under it. See
  [`licenses/OpenModelica-runtime.txt`](../../licenses/OpenModelica-runtime.txt).
- **Bodylight.js-FMU-Compiler glue.** This covers `jsglue/glue.c`, `jsglue/glue.js` and the
  `patch/` sources. The compiler repository is licensed GPL-3.0.

The other parts carry permissive licences. They are listed below, and their notices are kept in
[`licenses/`](../../licenses/).

| Component | Copyright | Licence | Notice |
|---|---|---|---|
| OpenModelica simulation runtime | Open Source Modelica Consortium (OSMC); Linköping University | per file: BSD-3-Clause or GPL-3.0 or OSMC-PL 1.2; GPL-3.0 or OSMC-PL 1.2; or OSMC-PL | `OpenModelica-runtime.txt` |
| Bodylight.js-FMU-Compiler glue | its authors | GPL-3.0 | `GPL-3.0.txt` |
| SUNDIALS CVODE 5.4.0 | Lawrence Livermore National Security; Southern Methodist University | BSD-3-Clause | `SUNDIALS-BSD-3-Clause.txt`, `SUNDIALS-NOTICE.txt` |
| FMI 2.0 headers | MODELISAR consortium; Modelica Association Project "FMI" | BSD-2-Clause | `FMI-BSD-2-Clause.txt` |
| ModelicaExternalC (tables, I/O) | Modelica Association and contributors | BSD-3-Clause | `ModelicaStandardLibrary-BSD-3-Clause.txt` |
| ModelicaMatIO | Modelica Association and contributors; Christopher C. Hulbert | BSD-3-Clause | `ModelicaMatIO-BSD-3-Clause.txt` |
| LAPACK / BLAS (f2c translation) | University of Tennessee; University of California Berkeley; University of Colorado Denver | modified BSD | `LAPACK-BSD.txt` |
| libf2c runtime | AT&T, Lucent Technologies and Bellcore | permissive (netlib notice) | `libf2c-Notice.txt` |
| MINPACK (cminpack) | University of Chicago, as Operator of Argonne National Laboratory | Minpack licence (BSD-like) | `MINPACK.txt` |
| uthash | Troy D. Hanson | BSD-1-Clause | `uthash-BSD-1-Clause.txt` |
| C99-snprintf | Holger Weiss and others | free use, no conditions | `C99-snprintf.txt` |
| portable-snippets safe-math | Evan Nemerson | CC0-1.0 | `portable-snippets-safe-math-CC0.txt` |
| Model equations | Pharmacolibrary authors | BSD-3-Clause | [Pharmacolibrary](https://github.com/creative-connections/Pharmacolibrary) |

This product includes software developed by the University of Chicago, as Operator of Argonne
National Laboratory.

## Corresponding source

The source of each `<Template>.js` comes from four places:

1. **The generated C code and runtime sources.** These are the `sources/` folder inside
   `models/fmu/<Template>.fmu`, which is a zip archive.
2. **The model.** This is the Modelica class that `<Template>` names in the Pharmacolibrary
   library, for example `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`.
3. **The build tool.** This is Bodylight.js-FMU-Compiler at commit
   `1c8c58b9c3ec23fd49794d0b012bae54321a04cf`, run as `./compile_docker.sh -o <Template>.fmu` with
   the `emscripten/emsdk` Docker image. That repository also holds the CVODE static libraries
   (`lib_cvode5.4.0/`).
4. **The command that runs the build.** The Pharmacolibrary pipeline runs it as
   `python -m pharmacolib.export.fmu --wasm`.
