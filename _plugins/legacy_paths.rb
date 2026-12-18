# frozen_string_literal: true

# Keeps retired asset URLs working by writing a second copy at the old path
# during the build. The file on disk stays the single source of truth, so the
# two can never drift apart the way a committed duplicate would.
#
# A redirect would be wrong here: these paths end in .pdf, and anything that
# downloads rather than browses (curl, a reference manager, a hiring portal)
# would receive HTML.
module Jekyll
  class AliasedStaticFile < StaticFile
    def initialize(site, base, dir, name, destination_path)
      super(site, base, dir, name)
      @destination_path = destination_path
    end

    def destination(dest)
      File.join(dest, @destination_path)
    end
  end

  class LegacyPathGenerator < Generator
    safe true
    priority :low

    # canonical file on disk => the retired URL it should also answer at
    ALIASES = { "assets/pdf/MerylCV.pdf" => "assets/MerylCV.pdf" }.freeze

    def generate(site)
      ALIASES.each do |source_relative, alias_relative|
        unless File.file?(File.join(site.source, source_relative))
          Jekyll.logger.warn "LegacyPath:", "#{source_relative} missing; #{alias_relative} will 404"
          next
        end
        dir  = File.dirname(source_relative)
        name = File.basename(source_relative)
        site.static_files << AliasedStaticFile.new(site, site.source, dir, name, alias_relative)
      end
    end
  end
end
